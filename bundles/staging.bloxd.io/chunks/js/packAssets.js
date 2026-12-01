export const id = 54;
export const ids = [54, 237];
export const modules = {
  36153: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      packDisplayName: () => jx,
      packModelMessage: () => Nx,
      packModelSummary: () => fx,
      refusedPackModels: () => Ax
    });
    var rx = Ox(36157),
      Kx = Ox(36164);
    const hx = "DRACO",
      cx = 0,
      Jx = 1,
      tx = 0,
      Sx = 1,
      Dx = 32768;

    function ox(xx) {
      const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      let Ox = 0;
      const rx = () => {
          if (Ox >= xx.byteLength) throw new RangeError("past the stream");
          return xx[Ox++]
        },
        Kx = () => {
          if (Ox + 4 > xx.byteLength) throw new RangeError("past the stream");
          const rx = Hx.getUint32(Ox, !0);
          return Ox += 4, rx
        },
        ox = () => {
          let xx = 0;
          for (let Hx = 0; Hx < 35; Hx += 7) {
            const Ox = rx();
            if (xx += (127 & Ox) * 2 ** Hx, 0 === (128 & Ox)) return xx
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let xx = 0; xx < hx.length; xx++)
          if (rx() !== hx.charCodeAt(xx)) return null;
        const Hx = rx(),
          ix = rx(),
          Xx = rx(),
          Ix = rx(),
          jx = rx() | rx() << 8;
        if (2 !== Hx) return null;
        0 !== (jx & Dx) && function(xx, Hx, Ox) {
          const rx = () => {
              Hx(Ox())
            },
            Kx = () => {
              let Ox = 1,
                Kx = !0;
              for (; Ox > 0;) {
                Ox--, Kx || rx(), Kx = !1;
                const hx = xx();
                for (let Ox = 0; Ox < hx; Ox++) rx(), Hx(xx());
                Ox += xx()
              }
            },
            hx = xx();
          for (let cx = 0; cx < hx; cx++) xx(), Kx();
          Kx()
        }(ox, (Hx => {
          if (Ox + Hx > xx.byteLength) throw new RangeError("past the stream");
          Ox += Hx
        }), rx);
        const Nx = ix < 2 ? Kx : ox;
        if (Xx === cx) return {
          faces: 0,
          vertices: Kx(),
          minor: ix
        };
        if (Xx !== Jx) return null;
        if (Ix === tx) {
          return {
            faces: Nx(),
            vertices: Nx(),
            minor: ix
          }
        }
        if (Ix !== Sx) return null;
        rx(), ix < 2 && ox();
        const Ax = ox();
        return {
          faces: ox(),
          vertices: Ax,
          minor: ix
        }
      } catch {
        return null
      }
    }

    function ix(xx, Hx, Ox) {
      var rx, Kx;
      if (null === (rx = null === (Kx = xx.extensionsUsed) || void 0 === Kx ? void 0 : Kx.includes("KHR_draco_mesh_compression")) || void 0 === rx || !rx) return null;
      for (const jx of null !== (hx = xx.meshes) && void 0 !== hx ? hx : []) {
        var hx;
        for (const rx of jx.primitives) {
          var cx, Jx, tx, Sx, Dx, ix;
          const Kx = null === (cx = rx.extensions) || void 0 === cx ? void 0 : cx.KHR_draco_mesh_compression;
          if ("object" !== typeof Kx || null === Kx) continue;
          const hx = null === (Jx = xx.bufferViews) || void 0 === Jx ? void 0 : Jx[Kx.bufferView];
          if (null === Hx || void 0 === hx) return Xx;
          const jx = null !== (tx = hx.byteOffset) && void 0 !== tx ? tx : 0,
            Nx = ox(Hx.subarray(jx, jx + hx.byteLength));
          if (null === Nx && !Ox) continue;
          const Ax = null !== (Sx = xx.accessors) && void 0 !== Sx ? Sx : [],
            fx = null === (Dx = Ax[rx.attributes.POSITION]) || void 0 === Dx ? void 0 : Dx.count,
            Tx = void 0 === rx.indices ? 0 : null === (ix = Ax[rx.indices]) || void 0 === ix ? void 0 : ix.count;
          if (null === Nx || void 0 === fx || void 0 === Tx || 3 * Nx.faces !== Tx || Nx.vertices > fx) return Xx;
          if (Ox && Nx.minor < 2) return Ix
        }
      }
      return null
    }
    const Xx = "has a Draco stream whose counts don't match its accessors",
      Ix = "has a Draco stream too old to decode: export it again";

    function jx(xx) {
      var Hx;
      return null !== (Hx = xx.name) && void 0 !== Hx ? Hx : xx.fromFolderName || xx.id
    }

    function Nx(xx, Hx, Ox) {
      return `Texture pack "${xx}": model "${Hx}" was not loaded because it ${Ox}. The default model is used instead.`
    }

    function Ax(xx, Hx, Ox) {
      let {
        strictDraco: hx = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const cx = {};
      for (const [Jx, tx] of Object.entries(Hx)) {
        let Hx;
        if (tx.startsWith("data:")) try {
          const xx = new Uint8Array((0, Kx.r)(tx));
          if (Hx = (0, rx.b)(xx), null === Hx) {
            const {
              json: Ox,
              bin: rx
            } = (0, Kx.B)(xx);
            Hx = ix(Ox, rx, hx)
          }
        } catch {
          Hx = "is not a binary glTF 2.0 file"
        } else Hx = "loads data from outside the file";
        Hx && (cx[Jx] = Hx, Ox && console.warn(Nx(xx, Jx, Hx)))
      }
      return cx
    }

    function fx(xx, Hx) {
      const Ox = Object.keys(Hx);
      if (0 === Ox.length) return null;
      if (1 === Ox.length) return Nx(xx, Ox[0], Hx[Ox[0]]);
      const rx = Ox.map((xx => `"${xx}" ${Hx[xx]}`)).join("; ");
      return `Texture pack "${xx}": ${Ox.length} models were not loaded (${rx}). The default models are used instead.`
    }
  },
  65689: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      packAssets: () => Ax
    });
    var rx = Ox(2578),
      Kx = Ox(2559),
      hx = Ox(36153),
      cx = Ox(4722),
      Jx = Ox(4754);

    function tx(xx, Hx, Ox, rx) {
      const Kx = `${(0,cx.d)(xx,Hx)}|sheets${Ox}`;
      return rx === Jx.d ? Kx : `${Kx}|layers${rx}`
    }
    var Sx = Ox(4761),
      Dx = Ox(4689),
      ox = Ox(4681),
      ix = Ox(4731);
    var Xx = Ox(56010);
    const Ix = 256;
    let jx = null,
      Nx = null;

    function Ax(xx) {
      var Hx;
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jx.d;
      if ((null === (Hx = jx) || void 0 === Hx ? void 0 : Hx.pack) === xx.pack && jx.maxLayerWidth === Ox) return jx.assets;
      const Ax = (0, Xx.e)(xx.pack, (0, Xx.i)(xx));
      if (null === Ax || !(0, Kx.f)(Ax)) return Promise.resolve(null);
      const Tx = async function(xx, Hx, Ox) {
        var Xx;
        const jx = null !== (Xx = xx.textureOverrides) && void 0 !== Xx ? Xx : {},
          {
            id: Ax,
            version: Tx
          } = xx.metaData,
          ax = Hx && Ax !== rx.p.CUSTOM,
          Px = {};
        ax && (Nx = Px);
        let zx, Wx, Yx = ax ? await async function(xx, Hx, Ox, rx) {
          const Kx = tx(xx, Hx, Ox, Jx.d),
            hx = tx(xx, Hx, Ox, rx),
            Sx = await (0, cx.i)((xx => xx === Kx || xx === hx));
          return null !== Sx && (rx === Jx.d || Sx.blockAtlasWidth <= rx) ? Sx : null
        }(Ax, Tx, Ix, Ox): null;
        if (null === Yx) {
          const {
            blockMetadata: xx,
            getDefaultTexture: Hx,
            textureNameToIndex: hx
          } = await (0, Kx.i)(), Jx = (0, Dx.c)(xx, ((xx, Ox) => ({
            url: fx(jx, Hx, xx, "block" === Ox ? ox.h.BLOCK : ox.h.ITEM)
          }))), Sx = await
          function(xx, Hx, Ox, rx, Kx, hx) {
            return (0, ix.e)((cx => cx.WasmTextureWorker.generateRequired(xx, Hx, Ox, rx, Kx, hx)))
          }(xx, hx, Jx, Ax === rx.c, Ox, Ix), Xx = Sx.assets;
          Yx = {
            ...Xx,
            averageColors: {}
          }, zx = Sx.averageColors(), ax && (Wx = zx.then((async xx => {
            null !== xx && Nx === Px && await
            function(xx, Hx, Ox, rx, Kx) {
              return (0, cx.p)(tx(xx, Hx, rx, Kx), Ox)
            }(Ax, Tx, {
              ...Xx,
              averageColors: xx
            }, Ix, Sx.layerCap)
          })))
        }
        return function(xx, Hx) {
          var Ox, rx;
          let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Jx = xx.averageColors, 0 === Object.keys(null !== Jx && void 0 !== Jx ? Jx : {}).length ? null : xx.averageColors)),
            cx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Jx;
          const tx = null !== (Ox = Hx.textureOverrides) && void 0 !== Ox ? Ox : {},
            Dx = null !== (rx = Hx.modelOverrides) && void 0 !== rx ? rx : {},
            ox = 0 === Object.keys(Dx).length ? {} : (0, hx.refusedPackModels)((0, hx.packDisplayName)(Hx.metaData), Dx, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: ix,
              rotatedBlockTextures: Xx
            } = xx,
            Ix = xx => {
              var Hx, Ox;
              return null !== (Hx = null !== (Ox = ix[xx]) && void 0 !== Ox ? Ox : Xx[xx]) && void 0 !== Hx ? Hx : null
            };
          return {
            terrain: {
              atlasSheets: xx.blockAtlasArr,
              texture: Ix
            },
            sheetPixels: [...xx.blockAtlasPixels],
            heldUntil: cx,
            sheetLayout: xx.imagesPerAtlas,
            sheetWidth: xx.blockAtlasWidth,
            armourAtlasUrl: xx.armourAtlas,
            texture: xx => {
              var Hx, Ox;
              return null !== (Hx = null !== (Ox = Ix(xx)) && void 0 !== Ox ? Ox : (0, Sx.b)(tx, xx)) && void 0 !== Hx ? Hx : null
            },
            model: xx => void 0 === ox[xx] && Dx[xx] || null,
            averageColours: Kx
          }
        }(Yx, xx, zx, Wx)
      }(Ax, null === xx.gameSource, Ox), ax = {
        pack: xx.pack,
        maxLayerWidth: Ox,
        assets: Tx
      };
      return jx = ax, Tx.catch((() => {
        jx === ax && (jx = null)
      })), Tx
    }

    function fx(xx, Hx, rx, Kx) {
      const hx = (0, Sx.b)(xx, rx);
      if (hx) return hx;
      try {
        return Hx(rx, Kx).url
      } catch {
        return Ox(4813)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);