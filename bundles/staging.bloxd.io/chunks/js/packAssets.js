export const id = 64;
export const ids = [64, 309];
export const modules = {
  39368: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      packDisplayName: () => Lk,
      packModelMessage: () => Dk,
      packModelSummary: () => Bk,
      refusedPackModels: () => bk
    });
    var rk = jk(6221),
      Yk = jk(6226);
    const Qk = "DRACO",
      wk = 0,
      Tk = 1,
      ck = 0,
      yk = 1,
      Uk = 32768;

    function Ak(kk) {
      const Rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let jk = 0;
      const rk = () => {
          if (jk >= kk.byteLength) throw new RangeError("past the stream");
          return kk[jk++]
        },
        Yk = () => {
          if (jk + 4 > kk.byteLength) throw new RangeError("past the stream");
          const rk = Rk.getUint32(jk, !0);
          return jk += 4, rk
        },
        Ak = () => {
          let kk = 0;
          for (let Rk = 0; Rk < 35; Rk += 7) {
            const jk = rk();
            if (kk += (127 & jk) * 2 ** Rk, 0 === (128 & jk)) return kk
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let kk = 0; kk < Qk.length; kk++)
          if (rk() !== Qk.charCodeAt(kk)) return null;
        const Rk = rk(),
          Ck = rk(),
          Ek = rk(),
          Gk = rk(),
          Lk = rk() | rk() << 8;
        if (2 !== Rk) return null;
        0 !== (Lk & Uk) && function(kk, Rk, jk) {
          const rk = () => {
              Rk(jk())
            },
            Yk = () => {
              let jk = 1,
                Yk = !0;
              for (; jk > 0;) {
                jk--, Yk || rk(), Yk = !1;
                const Qk = kk();
                for (let jk = 0; jk < Qk; jk++) rk(), Rk(kk());
                jk += kk()
              }
            },
            Qk = kk();
          for (let wk = 0; wk < Qk; wk++) kk(), Yk();
          Yk()
        }(Ak, (Rk => {
          if (jk + Rk > kk.byteLength) throw new RangeError("past the stream");
          jk += Rk
        }), rk);
        const Dk = Ck < 2 ? Yk : Ak;
        if (Ek === wk) return {
          faces: 0,
          vertices: Yk(),
          minor: Ck
        };
        if (Ek !== Tk) return null;
        if (Gk === ck) {
          return {
            faces: Dk(),
            vertices: Dk(),
            minor: Ck
          }
        }
        if (Gk !== yk) return null;
        rk(), Ck < 2 && Ak();
        const bk = Ak();
        return {
          faces: Ak(),
          vertices: bk,
          minor: Ck
        }
      } catch {
        return null
      }
    }

    function Ck(kk, Rk, jk) {
      var rk, Yk;
      if (null === (rk = null === (Yk = kk.extensionsUsed) || void 0 === Yk ? void 0 : Yk.includes("KHR_draco_mesh_compression")) || void 0 === rk || !rk) return null;
      for (const Lk of null !== (Qk = kk.meshes) && void 0 !== Qk ? Qk : []) {
        var Qk;
        for (const rk of Lk.primitives) {
          var wk, Tk, ck, yk, Uk, Ck;
          const Yk = null === (wk = rk.extensions) || void 0 === wk ? void 0 : wk.KHR_draco_mesh_compression;
          if ("object" !== typeof Yk || null === Yk) continue;
          const Qk = null === (Tk = kk.bufferViews) || void 0 === Tk ? void 0 : Tk[Yk.bufferView];
          if (null === Rk || void 0 === Qk) return Ek;
          const Lk = null !== (ck = Qk.byteOffset) && void 0 !== ck ? ck : 0,
            Dk = Ak(Rk.subarray(Lk, Lk + Qk.byteLength));
          if (null === Dk && !jk) continue;
          const bk = null !== (yk = kk.accessors) && void 0 !== yk ? yk : [],
            Bk = null === (Uk = bk[rk.attributes.POSITION]) || void 0 === Uk ? void 0 : Uk.count,
            Ik = void 0 === rk.indices ? 0 : null === (Ck = bk[rk.indices]) || void 0 === Ck ? void 0 : Ck.count;
          if (null === Dk || void 0 === Bk || void 0 === Ik || 3 * Dk.faces !== Ik || Dk.vertices > Bk) return Ek;
          if (jk && Dk.minor < 2) return Gk
        }
      }
      return null
    }
    const Ek = "has a Draco stream whose counts don't match its accessors",
      Gk = "has a Draco stream too old to decode: export it again";

    function Lk(kk) {
      var Rk;
      return null !== (Rk = kk.name) && void 0 !== Rk ? Rk : kk.fromFolderName || kk.id
    }

    function Dk(kk, Rk, jk) {
      return `Texture pack "${kk}": model "${Rk}" was not loaded because it ${jk}. The default model is used instead.`
    }

    function bk(kk, Rk, jk) {
      let {
        strictDraco: Qk = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const wk = {};
      for (const [Tk, ck] of Object.entries(Rk)) {
        let Rk;
        if (ck.startsWith("data:")) try {
          const kk = new Uint8Array((0, Yk.v)(ck));
          if (Rk = (0, rk.c)(kk), null === Rk) {
            const {
              json: jk,
              bin: rk
            } = (0, Yk.D)(kk);
            Rk = Ck(jk, rk, Qk)
          }
        } catch {
          Rk = "is not a binary glTF 2.0 file"
        } else Rk = "loads data from outside the file";
        Rk && (wk[Tk] = Rk, jk && console.warn(Dk(kk, Tk, Rk)))
      }
      return wk
    }

    function Bk(kk, Rk) {
      const jk = Object.keys(Rk);
      if (0 === jk.length) return null;
      if (1 === jk.length) return Dk(kk, jk[0], Rk[jk[0]]);
      const rk = jk.map((kk => `"${kk}" ${Rk[kk]}`)).join("; ");
      return `Texture pack "${kk}": ${jk.length} models were not loaded (${rk}). The default models are used instead.`
    }
  },
  67019: (kk, Rk, jk) => {
    jk.d(Rk, {
      packAssets: () => Bk
    });
    var rk = jk(3046),
      Yk = jk(3031),
      Qk = jk(6215),
      wk = jk(39368),
      Tk = jk(6248),
      ck = jk(6277);

    function yk(kk, Rk, jk, rk) {
      const Yk = `${(0,Tk.c)(kk,Rk)}|sheets${jk}`;
      return rk === ck.e ? Yk : `${Yk}|layers${rk}`
    }
    var Uk = jk(6279),
      Ak = jk(6192),
      Ck = jk(6184),
      Ek = jk(6255);
    var Gk = jk(56339);
    const Lk = 256;
    let Dk = null,
      bk = null;

    function Bk(kk) {
      var Rk;
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.e;
      if ((null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.pack) === kk.pack && Dk.maxLayerWidth === jk) return Dk.assets;
      const Bk = (0, Gk.g)(kk.pack, (0, Gk.n)(kk));
      if (null === Bk || !(0, Yk.h)(Bk)) return Promise.resolve(null);
      const dk = async function(kk, Rk, jk) {
        var Gk;
        const Dk = null !== (Gk = kk.textureOverrides) && void 0 !== Gk ? Gk : {},
          {
            id: Bk,
            version: dk
          } = kk.metaData,
          lk = Rk && Bk !== rk.r.CUSTOM,
          Sk = {};
        lk && (bk = Sk);
        let qk, nk, Kk = lk ? await async function(kk, Rk, jk, rk) {
          const Yk = yk(kk, Rk, jk, ck.e),
            Qk = yk(kk, Rk, jk, rk),
            wk = await (0, Tk.g)((kk => kk === Yk || kk === Qk));
          return null !== wk && (rk === ck.e || wk.blockAtlasWidth <= rk) ? wk : null
        }(Bk, dk, Lk, jk): null;
        if (null === Kk) {
          const {
            blockMetadata: kk,
            getDefaultTexture: Rk,
            textureNameToIndex: Qk
          } = await (0, Yk.l)(), wk = (0, Ak.e)(kk, ((kk, jk) => ({
            url: Ik(Dk, Rk, kk, "block" === jk ? Ck.d.BLOCK : Ck.d.ITEM)
          }))), ck = await
          function(kk, Rk, jk, rk, Yk, Qk) {
            return (0, Ek.b)((wk => wk.WasmTextureWorker.generateRequired(kk, Rk, jk, rk, Yk, Qk)))
          }(kk, Qk, wk, Bk === rk.e, jk, Lk), Uk = ck.assets;
          Kk = {
            ...Uk,
            averageColors: {}
          }, qk = ck.averageColors(), lk && (nk = qk.then((async kk => {
            null !== kk && bk === Sk && await
            function(kk, Rk, jk, rk, Yk) {
              return (0, Tk.o)(yk(kk, Rk, rk, Yk), jk)
            }(Bk, dk, {
              ...Uk,
              averageColors: kk
            }, Lk, ck.layerCap)
          })))
        }
        return function(kk, Rk) {
          var jk, rk;
          let Yk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((ck = kk.averageColors, 0 === Object.keys(null !== ck && void 0 !== ck ? ck : {}).length ? null : kk.averageColors)),
            Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var ck;
          const yk = null !== (jk = Rk.textureOverrides) && void 0 !== jk ? jk : {},
            Ak = null !== (rk = Rk.modelOverrides) && void 0 !== rk ? rk : {},
            Ck = 0 === Object.keys(Ak).length ? {} : (0, wk.refusedPackModels)((0, wk.packDisplayName)(Rk.metaData), Ak, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Ek,
              rotatedBlockTextures: Gk
            } = kk,
            Lk = (0, Qk.c)((kk => void 0 === Ck[kk] && Ak[kk] || null)),
            Dk = kk => {
              var Rk, jk;
              return null !== (Rk = null !== (jk = Ek[kk]) && void 0 !== jk ? jk : Gk[kk]) && void 0 !== Rk ? Rk : null
            };
          return {
            terrain: {
              atlasSheets: kk.blockAtlasArr,
              texture: Dk
            },
            sheetPixels: [...kk.blockAtlasPixels],
            heldUntil: Tk,
            sheetLayout: kk.imagesPerAtlas,
            sheetWidth: kk.blockAtlasWidth,
            armourAtlasUrl: kk.armourAtlas,
            texture: kk => {
              var Rk, jk;
              return null !== (Rk = null !== (jk = Dk(kk)) && void 0 !== jk ? jk : (0, Uk.c)(yk, kk)) && void 0 !== Rk ? Rk : null
            },
            model: Lk,
            averageColours: Yk
          }
        }(Kk, kk, qk, nk)
      }(Bk, null === kk.gameSource, jk), lk = {
        pack: kk.pack,
        maxLayerWidth: jk,
        assets: dk
      };
      return Dk = lk, dk.catch((() => {
        Dk === lk && (Dk = null)
      })), dk
    }

    function Ik(kk, Rk, rk, Yk) {
      const Qk = (0, Uk.b)(kk, rk);
      if (Qk) return Qk;
      try {
        return Rk(rk, Yk).url
      } catch {
        return jk(6328)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);