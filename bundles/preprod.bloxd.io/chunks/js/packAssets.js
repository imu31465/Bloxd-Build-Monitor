export const id = 63;
export const ids = [63, 301];
export const modules = {
  40378: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      packDisplayName: () => Jk,
      packModelMessage: () => Pk,
      packModelSummary: () => ck,
      refusedPackModels: () => xk
    });
    var Xk = Ck(6821),
      Sk = Ck(6823);
    const Tk = "DRACO",
      wk = 0,
      ik = 1,
      Gk = 0,
      Vk = 1,
      Yk = 32768;

    function dk(kk) {
      const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let Ck = 0;
      const Xk = () => {
          if (Ck >= kk.byteLength) throw new RangeError("past the stream");
          return kk[Ck++]
        },
        Sk = () => {
          if (Ck + 4 > kk.byteLength) throw new RangeError("past the stream");
          const Xk = ek.getUint32(Ck, !0);
          return Ck += 4, Xk
        },
        dk = () => {
          let kk = 0;
          for (let ek = 0; ek < 35; ek += 7) {
            const Ck = Xk();
            if (kk += (127 & Ck) * 2 ** ek, 0 === (128 & Ck)) return kk
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let kk = 0; kk < Tk.length; kk++)
          if (Xk() !== Tk.charCodeAt(kk)) return null;
        const ek = Xk(),
          uk = Xk(),
          Kk = Xk(),
          Qk = Xk(),
          Jk = Xk() | Xk() << 8;
        if (2 !== ek) return null;
        0 !== (Jk & Yk) && function(kk, ek, Ck) {
          const Xk = () => {
              ek(Ck())
            },
            Sk = () => {
              let Ck = 1,
                Sk = !0;
              for (; Ck > 0;) {
                Ck--, Sk || Xk(), Sk = !1;
                const Tk = kk();
                for (let Ck = 0; Ck < Tk; Ck++) Xk(), ek(kk());
                Ck += kk()
              }
            },
            Tk = kk();
          for (let wk = 0; wk < Tk; wk++) kk(), Sk();
          Sk()
        }(dk, (ek => {
          if (Ck + ek > kk.byteLength) throw new RangeError("past the stream");
          Ck += ek
        }), Xk);
        const Pk = uk < 2 ? Sk : dk;
        if (Kk === wk) return {
          faces: 0,
          vertices: Sk(),
          minor: uk
        };
        if (Kk !== ik) return null;
        if (Qk === Gk) {
          return {
            faces: Pk(),
            vertices: Pk(),
            minor: uk
          }
        }
        if (Qk !== Vk) return null;
        Xk(), uk < 2 && dk();
        const xk = dk();
        return {
          faces: dk(),
          vertices: xk,
          minor: uk
        }
      } catch {
        return null
      }
    }

    function uk(kk, ek, Ck) {
      var Xk, Sk;
      if (null === (Xk = null === (Sk = kk.extensionsUsed) || void 0 === Sk ? void 0 : Sk.includes("KHR_draco_mesh_compression")) || void 0 === Xk || !Xk) return null;
      for (const Jk of null !== (Tk = kk.meshes) && void 0 !== Tk ? Tk : []) {
        var Tk;
        for (const Xk of Jk.primitives) {
          var wk, ik, Gk, Vk, Yk, uk;
          const Sk = null === (wk = Xk.extensions) || void 0 === wk ? void 0 : wk.KHR_draco_mesh_compression;
          if ("object" !== typeof Sk || null === Sk) continue;
          const Tk = null === (ik = kk.bufferViews) || void 0 === ik ? void 0 : ik[Sk.bufferView];
          if (null === ek || void 0 === Tk) return Kk;
          const Jk = null !== (Gk = Tk.byteOffset) && void 0 !== Gk ? Gk : 0,
            Pk = dk(ek.subarray(Jk, Jk + Tk.byteLength));
          if (null === Pk && !Ck) continue;
          const xk = null !== (Vk = kk.accessors) && void 0 !== Vk ? Vk : [],
            ck = null === (Yk = xk[Xk.attributes.POSITION]) || void 0 === Yk ? void 0 : Yk.count,
            Ak = void 0 === Xk.indices ? 0 : null === (uk = xk[Xk.indices]) || void 0 === uk ? void 0 : uk.count;
          if (null === Pk || void 0 === ck || void 0 === Ak || 3 * Pk.faces !== Ak || Pk.vertices > ck) return Kk;
          if (Ck && Pk.minor < 2) return Qk
        }
      }
      return null
    }
    const Kk = "has a Draco stream whose counts don't match its accessors",
      Qk = "has a Draco stream too old to decode: export it again";

    function Jk(kk) {
      var ek;
      return null !== (ek = kk.name) && void 0 !== ek ? ek : kk.fromFolderName || kk.id
    }

    function Pk(kk, ek, Ck) {
      return `Texture pack "${kk}": model "${ek}" was not loaded because it ${Ck}. The default model is used instead.`
    }

    function xk(kk, ek, Ck) {
      let {
        strictDraco: Tk = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const wk = {};
      for (const [ik, Gk] of Object.entries(ek)) {
        let ek;
        if (Gk.startsWith("data:")) try {
          const kk = new Uint8Array((0, Sk.s)(Gk));
          if (ek = (0, Xk.c)(kk), null === ek) {
            const {
              json: Ck,
              bin: Xk
            } = (0, Sk.w)(kk);
            ek = uk(Ck, Xk, Tk)
          }
        } catch {
          ek = "is not a binary glTF 2.0 file"
        } else ek = "loads data from outside the file";
        ek && (wk[ik] = ek, Ck && console.warn(Pk(kk, ik, ek)))
      }
      return wk
    }

    function ck(kk, ek) {
      const Ck = Object.keys(ek);
      if (0 === Ck.length) return null;
      if (1 === Ck.length) return Pk(kk, Ck[0], ek[Ck[0]]);
      const Xk = Ck.map((kk => `"${kk}" ${ek[kk]}`)).join("; ");
      return `Texture pack "${kk}": ${Ck.length} models were not loaded (${Xk}). The default models are used instead.`
    }
  },
  67243: (kk, ek, Ck) => {
    Ck.d(ek, {
      packAssets: () => ck
    });
    var Xk = Ck(3209),
      Sk = Ck(3193),
      Tk = Ck(6815),
      wk = Ck(40378),
      ik = Ck(6852),
      Gk = Ck(6871);

    function Vk(kk, ek, Ck, Xk) {
      const Sk = `${(0,ik.e)(kk,ek)}|sheets${Ck}`;
      return Xk === Gk.c ? Sk : `${Sk}|layers${Xk}`
    }
    var Yk = Ck(6876),
      dk = Ck(6795),
      uk = Ck(6788),
      Kk = Ck(6858);
    var Qk = Ck(56197);
    const Jk = 256;
    let Pk = null,
      xk = null;

    function ck(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk.c;
      if ((null === (ek = Pk) || void 0 === ek ? void 0 : ek.pack) === kk.pack && Pk.maxLayerWidth === Ck) return Pk.assets;
      const ck = (0, Qk.f)(kk.pack, (0, Qk.k)(kk));
      if (null === ck || !(0, Sk.i)(ck)) return Promise.resolve(null);
      const yk = async function(kk, ek, Ck) {
        var Qk;
        const Pk = null !== (Qk = kk.textureOverrides) && void 0 !== Qk ? Qk : {},
          {
            id: ck,
            version: yk
          } = kk.metaData,
          Uk = ek && ck !== Xk.s.CUSTOM,
          Rk = {};
        Uk && (xk = Rk);
        let lk, pk, nk = Uk ? await async function(kk, ek, Ck, Xk) {
          const Sk = Vk(kk, ek, Ck, Gk.c),
            Tk = Vk(kk, ek, Ck, Xk),
            wk = await (0, ik.j)((kk => kk === Sk || kk === Tk));
          return null !== wk && (Xk === Gk.c || wk.blockAtlasWidth <= Xk) ? wk : null
        }(ck, yk, Jk, Ck): null;
        if (null === nk) {
          const {
            blockMetadata: kk,
            getDefaultTexture: ek,
            textureNameToIndex: Tk
          } = await (0, Sk.q)(), wk = (0, dk.c)(kk, ((kk, Ck) => ({
            url: Ak(Pk, ek, kk, "block" === Ck ? uk.g.BLOCK : uk.g.ITEM)
          }))), Gk = await
          function(kk, ek, Ck, Xk, Sk, Tk) {
            return (0, Kk.c)((wk => wk.WasmTextureWorker.generateRequired(kk, ek, Ck, Xk, Sk, Tk)))
          }(kk, Tk, wk, ck === Xk.d, Ck, Jk), Yk = Gk.assets;
          nk = {
            ...Yk,
            averageColors: {}
          }, lk = Gk.averageColors(), Uk && (pk = lk.then((async kk => {
            null !== kk && xk === Rk && await
            function(kk, ek, Ck, Xk, Sk) {
              return (0, ik.q)(Vk(kk, ek, Xk, Sk), Ck)
            }(ck, yk, {
              ...Yk,
              averageColors: kk
            }, Jk, Gk.layerCap)
          })))
        }
        return function(kk, ek) {
          var Ck, Xk;
          let Sk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Gk = kk.averageColors, 0 === Object.keys(null !== Gk && void 0 !== Gk ? Gk : {}).length ? null : kk.averageColors)),
            ik = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Gk;
          const Vk = null !== (Ck = ek.textureOverrides) && void 0 !== Ck ? Ck : {},
            dk = null !== (Xk = ek.modelOverrides) && void 0 !== Xk ? Xk : {},
            uk = 0 === Object.keys(dk).length ? {} : (0, wk.refusedPackModels)((0, wk.packDisplayName)(ek.metaData), dk, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Kk,
              rotatedBlockTextures: Qk
            } = kk,
            Jk = (0, Tk.d)((kk => void 0 === uk[kk] && dk[kk] || null)),
            Pk = kk => {
              var ek, Ck;
              return null !== (ek = null !== (Ck = Kk[kk]) && void 0 !== Ck ? Ck : Qk[kk]) && void 0 !== ek ? ek : null
            };
          return {
            terrain: {
              atlasSheets: kk.blockAtlasArr,
              texture: Pk
            },
            sheetPixels: [...kk.blockAtlasPixels],
            heldUntil: ik,
            sheetLayout: kk.imagesPerAtlas,
            sheetWidth: kk.blockAtlasWidth,
            armourAtlasUrl: kk.armourAtlas,
            texture: kk => {
              var ek, Ck;
              return null !== (ek = null !== (Ck = Pk(kk)) && void 0 !== Ck ? Ck : (0, Yk.e)(Vk, kk)) && void 0 !== ek ? ek : null
            },
            model: Jk,
            averageColours: Sk
          }
        }(nk, kk, lk, pk)
      }(ck, null === kk.gameSource, Ck), Uk = {
        pack: kk.pack,
        maxLayerWidth: Ck,
        assets: yk
      };
      return Pk = Uk, yk.catch((() => {
        Pk === Uk && (Pk = null)
      })), yk
    }

    function Ak(kk, ek, Xk, Sk) {
      const Tk = (0, Yk.d)(kk, Xk);
      if (Tk) return Tk;
      try {
        return ek(Xk, Sk).url
      } catch {
        return Ck(6960)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);