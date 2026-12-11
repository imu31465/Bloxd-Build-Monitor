export const id = 59;
export const ids = [59, 273];
export const modules = {
  37712: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => jx,
      d: () => Zx,
      g: () => Sx,
      j: () => Bx,
      l: () => ox,
      m: () => vx,
      o: () => Yx,
      q: () => hx,
      s: () => Px,
      u: () => fx,
      v: () => px
    });
    const Kx = 1179937895,
      rx = 1313821514;
    class vx extends Error {
      constructor(xx) {
        super(`GLB refused: it ${xx}`), this.reason = xx, this.name = "GlbRefused"
      }
    }
    class Bx extends Error {
      constructor(xx) {
        super(xx), this.name = "GlbError"
      }
    }
    class ox extends Bx {
      constructor(xx, Ex, Hx) {
        super(`fetching ${xx} failed: ${0===Ex?Hx:`${Ex} ${Hx}`}`), this.status = Ex
      }
    }

    function fx(xx) {
      return Reflect.get(xx, "scene")
    }
    const cx = 5130562,
      Tx = "is not a binary glTF 2.0 file";

    function px(xx) {
      var Ex;
      const Hx = xx instanceof Uint8Array ? xx : new Uint8Array(xx),
        Bx = function(xx) {
          const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
          if (xx.byteLength < 20 || Ex.getUint32(0, !0) !== Kx || 2 !== Ex.getUint32(4, !0)) return null;
          const Hx = Math.min(Ex.getUint32(8, !0), xx.byteLength),
            vx = Ex.getUint32(12, !0);
          if (Ex.getUint32(16, !0) !== rx || 20 + vx > Hx) return null;
          let Bx;
          try {
            Bx = JSON.parse((new TextDecoder).decode(xx.subarray(20, 20 + vx)))
          } catch {
            return null
          }
          return "object" === typeof Bx && null !== Bx ? {
            json: Bx,
            jsonEnd: 20 + vx,
            length: Hx
          } : null
        }(Hx);
      if (null === Bx) throw new vx(Tx);
      const ox = Bx.json,
        {
          jsonEnd: fx,
          length: px
        } = Bx,
        hx = new DataView(Hx.buffer, Hx.byteOffset, Hx.byteLength);
      let Px = -1,
        Zx = 0;
      for (let Kx = fx; Kx < px;) {
        if (Kx + 8 > px) throw new vx(Tx);
        const xx = hx.getUint32(Kx, !0),
          Ex = hx.getUint32(Kx + 4, !0);
        if (Kx + 8 + xx > px || Ex === rx || Ex === cx && -1 !== Px) throw new vx(Tx);
        Ex === cx && (Px = Kx + 8, Zx = xx), Kx += 8 + xx
      }
      let jx = null;
      const Yx = null === (Ex = ox.buffers) || void 0 === Ex ? void 0 : Ex[0];
      if (-1 !== Px && Yx && void 0 === Yx.uri) {
        if (!(Yx.byteLength >= 0) || Yx.byteLength > Zx) throw new vx(Tx);
        jx = new Uint8Array(Hx.buffer, Hx.byteOffset + Px, Yx.byteLength)
      }
      return {
        json: ox,
        bin: jx,
        fileBytes: Hx.byteLength
      }
    }

    function hx(xx) {
      const Ex = xx.slice(xx.indexOf(",") + 1),
        Hx = Uint8Array.fromBase64;
      if (Hx) return Hx(Ex).buffer;
      const Kx = atob(Ex),
        rx = new Uint8Array(Kx.length);
      for (let vx = 0; vx < Kx.length; vx++) rx[vx] = Kx.charCodeAt(vx);
      return rx.buffer
    }
    async function Px(xx) {
      if (xx.startsWith("data:")) return hx(xx);
      const Ex = await fetch(xx);
      if (!Ex.ok) throw new ox(xx, Ex.status, Ex.statusText);
      try {
        return await Ex.arrayBuffer()
      } catch (Hx) {
        if (Hx instanceof TypeError) throw new ox(xx, 0, `its download was cut off: ${Hx.message}`);
        throw Hx
      }
    }
    const Zx = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      jx = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Yx = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Sx = [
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
  37702: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      packDisplayName: () => jx,
      packModelMessage: () => Yx,
      packModelSummary: () => dx,
      refusedPackModels: () => Sx
    });
    var Kx = Hx(37709),
      rx = Hx(37712);
    const vx = "DRACO",
      Bx = 0,
      ox = 1,
      fx = 0,
      cx = 1,
      Tx = 32768;

    function px(xx) {
      const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      let Hx = 0;
      const Kx = () => {
          if (Hx >= xx.byteLength) throw new RangeError("past the stream");
          return xx[Hx++]
        },
        rx = () => {
          if (Hx + 4 > xx.byteLength) throw new RangeError("past the stream");
          const Kx = Ex.getUint32(Hx, !0);
          return Hx += 4, Kx
        },
        px = () => {
          let xx = 0;
          for (let Ex = 0; Ex < 35; Ex += 7) {
            const Hx = Kx();
            if (xx += (127 & Hx) * 2 ** Ex, 0 === (128 & Hx)) return xx
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let xx = 0; xx < vx.length; xx++)
          if (Kx() !== vx.charCodeAt(xx)) return null;
        const Ex = Kx(),
          hx = Kx(),
          Px = Kx(),
          Zx = Kx(),
          jx = Kx() | Kx() << 8;
        if (2 !== Ex) return null;
        0 !== (jx & Tx) && function(xx, Ex, Hx) {
          const Kx = () => {
              Ex(Hx())
            },
            rx = () => {
              let Hx = 1,
                rx = !0;
              for (; Hx > 0;) {
                Hx--, rx || Kx(), rx = !1;
                const vx = xx();
                for (let Hx = 0; Hx < vx; Hx++) Kx(), Ex(xx());
                Hx += xx()
              }
            },
            vx = xx();
          for (let Bx = 0; Bx < vx; Bx++) xx(), rx();
          rx()
        }(px, (Ex => {
          if (Hx + Ex > xx.byteLength) throw new RangeError("past the stream");
          Hx += Ex
        }), Kx);
        const Yx = hx < 2 ? rx : px;
        if (Px === Bx) return {
          faces: 0,
          vertices: rx(),
          minor: hx
        };
        if (Px !== ox) return null;
        if (Zx === fx) {
          return {
            faces: Yx(),
            vertices: Yx(),
            minor: hx
          }
        }
        if (Zx !== cx) return null;
        Kx(), hx < 2 && px();
        const Sx = px();
        return {
          faces: px(),
          vertices: Sx,
          minor: hx
        }
      } catch {
        return null
      }
    }

    function hx(xx, Ex, Hx) {
      var Kx, rx;
      if (null === (Kx = null === (rx = xx.extensionsUsed) || void 0 === rx ? void 0 : rx.includes("KHR_draco_mesh_compression")) || void 0 === Kx || !Kx) return null;
      for (const jx of null !== (vx = xx.meshes) && void 0 !== vx ? vx : []) {
        var vx;
        for (const Kx of jx.primitives) {
          var Bx, ox, fx, cx, Tx, hx;
          const rx = null === (Bx = Kx.extensions) || void 0 === Bx ? void 0 : Bx.KHR_draco_mesh_compression;
          if ("object" !== typeof rx || null === rx) continue;
          const vx = null === (ox = xx.bufferViews) || void 0 === ox ? void 0 : ox[rx.bufferView];
          if (null === Ex || void 0 === vx) return Px;
          const jx = null !== (fx = vx.byteOffset) && void 0 !== fx ? fx : 0,
            Yx = px(Ex.subarray(jx, jx + vx.byteLength));
          if (null === Yx && !Hx) continue;
          const Sx = null !== (cx = xx.accessors) && void 0 !== cx ? cx : [],
            dx = null === (Tx = Sx[Kx.attributes.POSITION]) || void 0 === Tx ? void 0 : Tx.count,
            Gx = void 0 === Kx.indices ? 0 : null === (hx = Sx[Kx.indices]) || void 0 === hx ? void 0 : hx.count;
          if (null === Yx || void 0 === dx || void 0 === Gx || 3 * Yx.faces !== Gx || Yx.vertices > dx) return Px;
          if (Hx && Yx.minor < 2) return Zx
        }
      }
      return null
    }
    const Px = "has a Draco stream whose counts don't match its accessors",
      Zx = "has a Draco stream too old to decode: export it again";

    function jx(xx) {
      var Ex;
      return null !== (Ex = xx.name) && void 0 !== Ex ? Ex : xx.fromFolderName || xx.id
    }

    function Yx(xx, Ex, Hx) {
      return `Texture pack "${xx}": model "${Ex}" was not loaded because it ${Hx}. The default model is used instead.`
    }

    function Sx(xx, Ex, Hx) {
      let {
        strictDraco: vx = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Bx = {};
      for (const [ox, fx] of Object.entries(Ex)) {
        let Ex;
        if (fx.startsWith("data:")) try {
          const xx = new Uint8Array((0, rx.q)(fx));
          if (Ex = (0, Kx.d)(xx), null === Ex) {
            const {
              json: Hx,
              bin: Kx
            } = (0, rx.v)(xx);
            Ex = hx(Hx, Kx, vx)
          }
        } catch {
          Ex = "is not a binary glTF 2.0 file"
        } else Ex = "loads data from outside the file";
        Ex && (Bx[ox] = Ex, Hx && console.warn(Yx(xx, ox, Ex)))
      }
      return Bx
    }

    function dx(xx, Ex) {
      const Hx = Object.keys(Ex);
      if (0 === Hx.length) return null;
      if (1 === Hx.length) return Yx(xx, Hx[0], Ex[Hx[0]]);
      const Kx = Hx.map((xx => `"${xx}" ${Ex[xx]}`)).join("; ");
      return `Texture pack "${xx}": ${Hx.length} models were not loaded (${Kx}). The default models are used instead.`
    }
  },
  64974: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      packAssets: () => Sx
    });
    var Kx = Hx(2801),
      rx = Hx(2786),
      vx = Hx(37702),
      Bx = Hx(5668),
      ox = Hx(5686);

    function fx(xx, Ex, Hx, Kx) {
      const rx = `${(0,Bx.c)(xx,Ex)}|sheets${Hx}`;
      return Kx === ox.e ? rx : `${rx}|layers${Kx}`
    }
    var cx = Hx(5689),
      Tx = Hx(5642),
      px = Hx(5629),
      hx = Hx(5672);
    var Px = Hx(54429);
    const Zx = 256;
    let jx = null,
      Yx = null;

    function Sx(xx) {
      var Ex;
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox.e;
      if ((null === (Ex = jx) || void 0 === Ex ? void 0 : Ex.pack) === xx.pack && jx.maxLayerWidth === Hx) return jx.assets;
      const Sx = (0, Px.g)(xx.pack, (0, Px.n)(xx));
      if (null === Sx || !(0, rx.h)(Sx)) return Promise.resolve(null);
      const Gx = async function(xx, Ex, Hx) {
        var Px;
        const jx = null !== (Px = xx.textureOverrides) && void 0 !== Px ? Px : {},
          {
            id: Sx,
            version: Gx
          } = xx.metaData,
          ux = Ex && Sx !== Kx.l.CUSTOM,
          ax = {};
        ux && (Yx = ax);
        let Rx, tx, Ax = ux ? await async function(xx, Ex, Hx, Kx) {
          const rx = fx(xx, Ex, Hx, ox.e),
            vx = fx(xx, Ex, Hx, Kx),
            cx = await (0, Bx.i)((xx => xx === rx || xx === vx));
          return null !== cx && (Kx === ox.e || cx.blockAtlasWidth <= Kx) ? cx : null
        }(Sx, Gx, Zx, Hx): null;
        if (null === Ax) {
          const {
            blockMetadata: xx,
            getDefaultTexture: Ex,
            textureNameToIndex: vx
          } = await (0, rx.m)(), ox = (0, Tx.c)(xx, ((xx, Hx) => ({
            url: dx(jx, Ex, xx, "block" === Hx ? px.g.BLOCK : px.g.ITEM)
          }))), cx = await
          function(xx, Ex, Hx, Kx, rx, vx) {
            return (0, hx.c)((Bx => Bx.WasmTextureWorker.generateRequired(xx, Ex, Hx, Kx, rx, vx)))
          }(xx, vx, ox, Sx === Kx.b, Hx, Zx), Px = cx.assets;
          Ax = {
            ...Px,
            averageColors: {}
          }, Rx = cx.averageColors(), ux && (tx = Rx.then((async xx => {
            null !== xx && Yx === ax && await
            function(xx, Ex, Hx, Kx, rx) {
              return (0, Bx.m)(fx(xx, Ex, Kx, rx), Hx)
            }(Sx, Gx, {
              ...Px,
              averageColors: xx
            }, Zx, cx.layerCap)
          })))
        }
        return function(xx, Ex) {
          var Hx, Kx;
          let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((ox = xx.averageColors, 0 === Object.keys(null !== ox && void 0 !== ox ? ox : {}).length ? null : xx.averageColors)),
            Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var ox;
          const fx = null !== (Hx = Ex.textureOverrides) && void 0 !== Hx ? Hx : {},
            Tx = null !== (Kx = Ex.modelOverrides) && void 0 !== Kx ? Kx : {},
            px = 0 === Object.keys(Tx).length ? {} : (0, vx.refusedPackModels)((0, vx.packDisplayName)(Ex.metaData), Tx, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: hx,
              rotatedBlockTextures: Px
            } = xx,
            Zx = xx => {
              var Ex, Hx;
              return null !== (Ex = null !== (Hx = hx[xx]) && void 0 !== Hx ? Hx : Px[xx]) && void 0 !== Ex ? Ex : null
            };
          return {
            terrain: {
              atlasSheets: xx.blockAtlasArr,
              texture: Zx
            },
            sheetPixels: [...xx.blockAtlasPixels],
            heldUntil: Bx,
            sheetLayout: xx.imagesPerAtlas,
            sheetWidth: xx.blockAtlasWidth,
            armourAtlasUrl: xx.armourAtlas,
            texture: xx => {
              var Ex, Hx;
              return null !== (Ex = null !== (Hx = Zx(xx)) && void 0 !== Hx ? Hx : (0, cx.e)(fx, xx)) && void 0 !== Ex ? Ex : null
            },
            model: xx => void 0 === px[xx] && Tx[xx] || null,
            averageColours: rx
          }
        }(Ax, xx, Rx, tx)
      }(Sx, null === xx.gameSource, Hx), ux = {
        pack: xx.pack,
        maxLayerWidth: Hx,
        assets: Gx
      };
      return jx = ux, Gx.catch((() => {
        jx === ux && (jx = null)
      })), Gx
    }

    function dx(xx, Ex, Kx, rx) {
      const vx = (0, cx.e)(xx, Kx);
      if (vx) return vx;
      try {
        return Ex(Kx, rx).url
      } catch {
        return Hx(5756)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);