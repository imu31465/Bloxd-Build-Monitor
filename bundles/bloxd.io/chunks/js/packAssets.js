export const id = 58;
export const ids = [58, 260];
export const modules = {
  37161: (xx, px, gx) => {
    gx.d(px, {
      d: () => lx,
      e: () => Nx,
      f: () => cx,
      g: () => bx,
      j: () => Fx,
      m: () => Ux,
      n: () => Ix,
      p: () => ax,
      s: () => wx,
      t: () => fx,
      w: () => sx
    });
    const Zx = 1179937895,
      Px = 1313821514;
    class Ux extends Error {
      constructor(xx) {
        super(`GLB refused: it ${xx}`), this.reason = xx, this.name = "GlbRefused"
      }
    }
    class bx extends Error {
      constructor(xx) {
        super(xx), this.name = "GlbError"
      }
    }
    class Fx extends bx {
      constructor(xx, px, gx) {
        super(`fetching ${xx} failed: ${0===px?gx:`${px} ${gx}`}`), this.status = px
      }
    }

    function fx(xx) {
      return Reflect.get(xx, "scene")
    }
    const zx = 5130562,
      kx = "is not a binary glTF 2.0 file";

    function sx(xx) {
      var px;
      const gx = xx instanceof Uint8Array ? xx : new Uint8Array(xx),
        bx = function(xx) {
          const px = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
          if (xx.byteLength < 20 || px.getUint32(0, !0) !== Zx || 2 !== px.getUint32(4, !0)) return null;
          const gx = Math.min(px.getUint32(8, !0), xx.byteLength),
            Ux = px.getUint32(12, !0);
          if (px.getUint32(16, !0) !== Px || 20 + Ux > gx) return null;
          let bx;
          try {
            bx = JSON.parse((new TextDecoder).decode(xx.subarray(20, 20 + Ux)))
          } catch {
            return null
          }
          return "object" === typeof bx && null !== bx ? {
            json: bx,
            jsonEnd: 20 + Ux,
            length: gx
          } : null
        }(gx);
      if (null === bx) throw new Ux(kx);
      const Fx = bx.json,
        {
          jsonEnd: fx,
          length: sx
        } = bx,
        ax = new DataView(gx.buffer, gx.byteOffset, gx.byteLength);
      let wx = -1,
        Nx = 0;
      for (let Zx = fx; Zx < sx;) {
        if (Zx + 8 > sx) throw new Ux(kx);
        const xx = ax.getUint32(Zx, !0),
          px = ax.getUint32(Zx + 4, !0);
        if (Zx + 8 + xx > sx || px === Px || px === zx && -1 !== wx) throw new Ux(kx);
        px === zx && (wx = Zx + 8, Nx = xx), Zx += 8 + xx
      }
      let lx = null;
      const Ix = null === (px = Fx.buffers) || void 0 === px ? void 0 : px[0];
      if (-1 !== wx && Ix && void 0 === Ix.uri) {
        if (!(Ix.byteLength >= 0) || Ix.byteLength > Nx) throw new Ux(kx);
        lx = new Uint8Array(gx.buffer, gx.byteOffset + wx, Ix.byteLength)
      }
      return {
        json: Fx,
        bin: lx,
        fileBytes: gx.byteLength
      }
    }

    function ax(xx) {
      const px = xx.slice(xx.indexOf(",") + 1),
        gx = Uint8Array.fromBase64;
      if (gx) return gx(px).buffer;
      const Zx = atob(px),
        Px = new Uint8Array(Zx.length);
      for (let Ux = 0; Ux < Zx.length; Ux++) Px[Ux] = Zx.charCodeAt(Ux);
      return Px.buffer
    }
    async function wx(xx) {
      if (xx.startsWith("data:")) return ax(xx);
      const px = await fetch(xx);
      if (!px.ok) throw new Fx(xx, px.status, px.statusText);
      try {
        return await px.arrayBuffer()
      } catch (gx) {
        if (gx instanceof TypeError) throw new Fx(xx, 0, `its download was cut off: ${gx.message}`);
        throw gx
      }
    }
    const Nx = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      lx = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Ix = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      cx = [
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
  },
  37145: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      packDisplayName: () => lx,
      packModelMessage: () => Ix,
      packModelSummary: () => vx,
      refusedPackModels: () => cx
    });
    var Zx = gx(37152),
      Px = gx(37161);
    const Ux = "DRACO",
      bx = 0,
      Fx = 1,
      fx = 0,
      zx = 1,
      kx = 32768;

    function sx(xx) {
      const px = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      let gx = 0;
      const Zx = () => {
          if (gx >= xx.byteLength) throw new RangeError("past the stream");
          return xx[gx++]
        },
        Px = () => {
          if (gx + 4 > xx.byteLength) throw new RangeError("past the stream");
          const Zx = px.getUint32(gx, !0);
          return gx += 4, Zx
        },
        sx = () => {
          let xx = 0;
          for (let px = 0; px < 35; px += 7) {
            const gx = Zx();
            if (xx += (127 & gx) * 2 ** px, 0 === (128 & gx)) return xx
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let xx = 0; xx < Ux.length; xx++)
          if (Zx() !== Ux.charCodeAt(xx)) return null;
        const px = Zx(),
          ax = Zx(),
          wx = Zx(),
          Nx = Zx(),
          lx = Zx() | Zx() << 8;
        if (2 !== px) return null;
        0 !== (lx & kx) && function(xx, px, gx) {
          const Zx = () => {
              px(gx())
            },
            Px = () => {
              let gx = 1,
                Px = !0;
              for (; gx > 0;) {
                gx--, Px || Zx(), Px = !1;
                const Ux = xx();
                for (let gx = 0; gx < Ux; gx++) Zx(), px(xx());
                gx += xx()
              }
            },
            Ux = xx();
          for (let bx = 0; bx < Ux; bx++) xx(), Px();
          Px()
        }(sx, (px => {
          if (gx + px > xx.byteLength) throw new RangeError("past the stream");
          gx += px
        }), Zx);
        const Ix = ax < 2 ? Px : sx;
        if (wx === bx) return {
          faces: 0,
          vertices: Px(),
          minor: ax
        };
        if (wx !== Fx) return null;
        if (Nx === fx) {
          return {
            faces: Ix(),
            vertices: Ix(),
            minor: ax
          }
        }
        if (Nx !== zx) return null;
        Zx(), ax < 2 && sx();
        const cx = sx();
        return {
          faces: sx(),
          vertices: cx,
          minor: ax
        }
      } catch {
        return null
      }
    }

    function ax(xx, px, gx) {
      var Zx, Px;
      if (null === (Zx = null === (Px = xx.extensionsUsed) || void 0 === Px ? void 0 : Px.includes("KHR_draco_mesh_compression")) || void 0 === Zx || !Zx) return null;
      for (const lx of null !== (Ux = xx.meshes) && void 0 !== Ux ? Ux : []) {
        var Ux;
        for (const Zx of lx.primitives) {
          var bx, Fx, fx, zx, kx, ax;
          const Px = null === (bx = Zx.extensions) || void 0 === bx ? void 0 : bx.KHR_draco_mesh_compression;
          if ("object" !== typeof Px || null === Px) continue;
          const Ux = null === (Fx = xx.bufferViews) || void 0 === Fx ? void 0 : Fx[Px.bufferView];
          if (null === px || void 0 === Ux) return wx;
          const lx = null !== (fx = Ux.byteOffset) && void 0 !== fx ? fx : 0,
            Ix = sx(px.subarray(lx, lx + Ux.byteLength));
          if (null === Ix && !gx) continue;
          const cx = null !== (zx = xx.accessors) && void 0 !== zx ? zx : [],
            vx = null === (kx = cx[Zx.attributes.POSITION]) || void 0 === kx ? void 0 : kx.count,
            dx = void 0 === Zx.indices ? 0 : null === (ax = cx[Zx.indices]) || void 0 === ax ? void 0 : ax.count;
          if (null === Ix || void 0 === vx || void 0 === dx || 3 * Ix.faces !== dx || Ix.vertices > vx) return wx;
          if (gx && Ix.minor < 2) return Nx
        }
      }
      return null
    }
    const wx = "has a Draco stream whose counts don't match its accessors",
      Nx = "has a Draco stream too old to decode: export it again";

    function lx(xx) {
      var px;
      return null !== (px = xx.name) && void 0 !== px ? px : xx.fromFolderName || xx.id
    }

    function Ix(xx, px, gx) {
      return `Texture pack "${xx}": model "${px}" was not loaded because it ${gx}. The default model is used instead.`
    }

    function cx(xx, px, gx) {
      let {
        strictDraco: Ux = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const bx = {};
      for (const [Fx, fx] of Object.entries(px)) {
        let px;
        if (fx.startsWith("data:")) try {
          const xx = new Uint8Array((0, Px.p)(fx));
          if (px = (0, Zx.b)(xx), null === px) {
            const {
              json: gx,
              bin: Zx
            } = (0, Px.w)(xx);
            px = ax(gx, Zx, Ux)
          }
        } catch {
          px = "is not a binary glTF 2.0 file"
        } else px = "loads data from outside the file";
        px && (bx[Fx] = px, gx && console.warn(Ix(xx, Fx, px)))
      }
      return bx
    }

    function vx(xx, px) {
      const gx = Object.keys(px);
      if (0 === gx.length) return null;
      if (1 === gx.length) return Ix(xx, gx[0], px[gx[0]]);
      const Zx = gx.map((xx => `"${xx}" ${px[xx]}`)).join("; ");
      return `Texture pack "${xx}": ${gx.length} models were not loaded (${Zx}). The default models are used instead.`
    }
  },
  67835: (xx, px, gx) => {
    gx.d(px, {
      packAssets: () => cx
    });
    var Zx = gx(2751),
      Px = gx(2738),
      Ux = gx(37145),
      bx = gx(5258),
      Fx = gx(5285);

    function fx(xx, px, gx, Zx) {
      const Px = `${(0,bx.d)(xx,px)}|sheets${gx}`;
      return Zx === Fx.b ? Px : `${Px}|layers${Zx}`
    }
    var zx = gx(5289),
      kx = gx(5232),
      sx = gx(5221),
      ax = gx(5263);
    var wx = gx(58033);
    const Nx = 256;
    let lx = null,
      Ix = null;

    function cx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx.b;
      if ((null === (px = lx) || void 0 === px ? void 0 : px.pack) === xx.pack && lx.maxLayerWidth === gx) return lx.assets;
      const cx = (0, wx.d)(xx.pack, (0, wx.i)(xx));
      if (null === cx || !(0, Px.f)(cx)) return Promise.resolve(null);
      const dx = async function(xx, px, gx) {
        var wx;
        const lx = null !== (wx = xx.textureOverrides) && void 0 !== wx ? wx : {},
          {
            id: cx,
            version: dx
          } = xx.metaData,
          Yx = px && cx !== Zx.o.CUSTOM,
          qx = {};
        Yx && (Ix = qx);
        let hx, nx, ox = Yx ? await async function(xx, px, gx, Zx) {
          const Px = fx(xx, px, gx, Fx.b),
            Ux = fx(xx, px, gx, Zx),
            zx = await (0, bx.i)((xx => xx === Px || xx === Ux));
          return null !== zx && (Zx === Fx.b || zx.blockAtlasWidth <= Zx) ? zx : null
        }(cx, dx, Nx, gx): null;
        if (null === ox) {
          const {
            blockMetadata: xx,
            getDefaultTexture: px,
            textureNameToIndex: Ux
          } = await (0, Px.l)(), Fx = (0, kx.c)(xx, ((xx, gx) => ({
            url: vx(lx, px, xx, "block" === gx ? sx.e.BLOCK : sx.e.ITEM)
          }))), zx = await
          function(xx, px, gx, Zx, Px, Ux) {
            return (0, ax.e)((bx => bx.WasmTextureWorker.generateRequired(xx, px, gx, Zx, Px, Ux)))
          }(xx, Ux, Fx, cx === Zx.e, gx, Nx), wx = zx.assets;
          ox = {
            ...wx,
            averageColors: {}
          }, hx = zx.averageColors(), Yx && (nx = hx.then((async xx => {
            null !== xx && Ix === qx && await
            function(xx, px, gx, Zx, Px) {
              return (0, bx.m)(fx(xx, px, Zx, Px), gx)
            }(cx, dx, {
              ...wx,
              averageColors: xx
            }, Nx, zx.layerCap)
          })))
        }
        return function(xx, px) {
          var gx, Zx;
          let Px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Fx = xx.averageColors, 0 === Object.keys(null !== Fx && void 0 !== Fx ? Fx : {}).length ? null : xx.averageColors)),
            bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Fx;
          const fx = null !== (gx = px.textureOverrides) && void 0 !== gx ? gx : {},
            kx = null !== (Zx = px.modelOverrides) && void 0 !== Zx ? Zx : {},
            sx = 0 === Object.keys(kx).length ? {} : (0, Ux.refusedPackModels)((0, Ux.packDisplayName)(px.metaData), kx, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: ax,
              rotatedBlockTextures: wx
            } = xx,
            Nx = xx => {
              var px, gx;
              return null !== (px = null !== (gx = ax[xx]) && void 0 !== gx ? gx : wx[xx]) && void 0 !== px ? px : null
            };
          return {
            terrain: {
              atlasSheets: xx.blockAtlasArr,
              texture: Nx
            },
            sheetPixels: [...xx.blockAtlasPixels],
            heldUntil: bx,
            sheetLayout: xx.imagesPerAtlas,
            sheetWidth: xx.blockAtlasWidth,
            armourAtlasUrl: xx.armourAtlas,
            texture: xx => {
              var px, gx;
              return null !== (px = null !== (gx = Nx(xx)) && void 0 !== gx ? gx : (0, zx.c)(fx, xx)) && void 0 !== px ? px : null
            },
            model: xx => void 0 === sx[xx] && kx[xx] || null,
            averageColours: Px
          }
        }(ox, xx, hx, nx)
      }(cx, null === xx.gameSource, gx), Yx = {
        pack: xx.pack,
        maxLayerWidth: gx,
        assets: dx
      };
      return lx = Yx, dx.catch((() => {
        lx === Yx && (lx = null)
      })), dx
    }

    function vx(xx, px, Zx, Px) {
      const Ux = (0, zx.c)(xx, Zx);
      if (Ux) return Ux;
      try {
        return px(Zx, Px).url
      } catch {
        return gx(5357)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);