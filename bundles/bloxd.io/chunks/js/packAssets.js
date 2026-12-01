export const id = 56;
export const ids = [56, 247];
export const modules = {
  36315: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      packDisplayName: () => me,
      packModelMessage: () => Oe,
      packModelSummary: () => ue,
      refusedPackModels: () => Re
    });
    var Be = Pe(36324),
      fe = Pe(36331);
    const Ee = "DRACO",
      Ne = 0,
      Qe = 1,
      Fe = 0,
      ge = 1,
      Ue = 32768;

    function Ke(ee) {
      const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      let Pe = 0;
      const Be = () => {
          if (Pe >= ee.byteLength) throw new RangeError("past the stream");
          return ee[Pe++]
        },
        fe = () => {
          if (Pe + 4 > ee.byteLength) throw new RangeError("past the stream");
          const Be = Me.getUint32(Pe, !0);
          return Pe += 4, Be
        },
        Ke = () => {
          let ee = 0;
          for (let Me = 0; Me < 35; Me += 7) {
            const Pe = Be();
            if (ee += (127 & Pe) * 2 ** Me, 0 === (128 & Pe)) return ee
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ee = 0; ee < Ee.length; ee++)
          if (Be() !== Ee.charCodeAt(ee)) return null;
        const Me = Be(),
          ke = Be(),
          ie = Be(),
          de = Be(),
          me = Be() | Be() << 8;
        if (2 !== Me) return null;
        0 !== (me & Ue) && function(ee, Me, Pe) {
          const Be = () => {
              Me(Pe())
            },
            fe = () => {
              let Pe = 1,
                fe = !0;
              for (; Pe > 0;) {
                Pe--, fe || Be(), fe = !1;
                const Ee = ee();
                for (let Pe = 0; Pe < Ee; Pe++) Be(), Me(ee());
                Pe += ee()
              }
            },
            Ee = ee();
          for (let Ne = 0; Ne < Ee; Ne++) ee(), fe();
          fe()
        }(Ke, (Me => {
          if (Pe + Me > ee.byteLength) throw new RangeError("past the stream");
          Pe += Me
        }), Be);
        const Oe = ke < 2 ? fe : Ke;
        if (ie === Ne) return {
          faces: 0,
          vertices: fe(),
          minor: ke
        };
        if (ie !== Qe) return null;
        if (de === Fe) {
          return {
            faces: Oe(),
            vertices: Oe(),
            minor: ke
          }
        }
        if (de !== ge) return null;
        Be(), ke < 2 && Ke();
        const Re = Ke();
        return {
          faces: Ke(),
          vertices: Re,
          minor: ke
        }
      } catch {
        return null
      }
    }

    function ke(ee, Me, Pe) {
      var Be, fe;
      if (null === (Be = null === (fe = ee.extensionsUsed) || void 0 === fe ? void 0 : fe.includes("KHR_draco_mesh_compression")) || void 0 === Be || !Be) return null;
      for (const me of null !== (Ee = ee.meshes) && void 0 !== Ee ? Ee : []) {
        var Ee;
        for (const Be of me.primitives) {
          var Ne, Qe, Fe, ge, Ue, ke;
          const fe = null === (Ne = Be.extensions) || void 0 === Ne ? void 0 : Ne.KHR_draco_mesh_compression;
          if ("object" !== typeof fe || null === fe) continue;
          const Ee = null === (Qe = ee.bufferViews) || void 0 === Qe ? void 0 : Qe[fe.bufferView];
          if (null === Me || void 0 === Ee) return ie;
          const me = null !== (Fe = Ee.byteOffset) && void 0 !== Fe ? Fe : 0,
            Oe = Ke(Me.subarray(me, me + Ee.byteLength));
          if (null === Oe && !Pe) continue;
          const Re = null !== (ge = ee.accessors) && void 0 !== ge ? ge : [],
            ue = null === (Ue = Re[Be.attributes.POSITION]) || void 0 === Ue ? void 0 : Ue.count,
            Ze = void 0 === Be.indices ? 0 : null === (ke = Re[Be.indices]) || void 0 === ke ? void 0 : ke.count;
          if (null === Oe || void 0 === ue || void 0 === Ze || 3 * Oe.faces !== Ze || Oe.vertices > ue) return ie;
          if (Pe && Oe.minor < 2) return de
        }
      }
      return null
    }
    const ie = "has a Draco stream whose counts don't match its accessors",
      de = "has a Draco stream too old to decode: export it again";

    function me(ee) {
      var Me;
      return null !== (Me = ee.name) && void 0 !== Me ? Me : ee.fromFolderName || ee.id
    }

    function Oe(ee, Me, Pe) {
      return `Texture pack "${ee}": model "${Me}" was not loaded because it ${Pe}. The default model is used instead.`
    }

    function Re(ee, Me, Pe) {
      let {
        strictDraco: Ee = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ne = {};
      for (const [Qe, Fe] of Object.entries(Me)) {
        let Me;
        if (Fe.startsWith("data:")) try {
          const ee = new Uint8Array((0, fe.q)(Fe));
          if (Me = (0, Be.d)(ee), null === Me) {
            const {
              json: Pe,
              bin: Be
            } = (0, fe.z)(ee);
            Me = ke(Pe, Be, Ee)
          }
        } catch {
          Me = "is not a binary glTF 2.0 file"
        } else Me = "loads data from outside the file";
        Me && (Ne[Qe] = Me, Pe && console.warn(Oe(ee, Qe, Me)))
      }
      return Ne
    }

    function ue(ee, Me) {
      const Pe = Object.keys(Me);
      if (0 === Pe.length) return null;
      if (1 === Pe.length) return Oe(ee, Pe[0], Me[Pe[0]]);
      const Be = Pe.map((ee => `"${ee}" ${Me[ee]}`)).join("; ");
      return `Texture pack "${ee}": ${Pe.length} models were not loaded (${Be}). The default models are used instead.`
    }
  },
  66208: (ee, Me, Pe) => {
    Pe.d(Me, {
      packAssets: () => Re
    });
    var Be = Pe(2535),
      fe = Pe(2518),
      Ee = Pe(36315),
      Ne = Pe(4660),
      Qe = Pe(4691);

    function Fe(ee, Me, Pe, Be) {
      const fe = `${(0,Ne.c)(ee,Me)}|sheets${Pe}`;
      return Be === Qe.c ? fe : `${fe}|layers${Be}`
    }
    var ge = Pe(4695),
      Ue = Pe(4629),
      Ke = Pe(4616),
      ke = Pe(4664);
    var ie = Pe(56322);
    const de = 256;
    let me = null,
      Oe = null;

    function Re(ee) {
      var Me;
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe.c;
      if ((null === (Me = me) || void 0 === Me ? void 0 : Me.pack) === ee.pack && me.maxLayerWidth === Pe) return me.assets;
      const Re = (0, ie.e)(ee.pack, (0, ie.k)(ee));
      if (null === Re || !(0, fe.f)(Re)) return Promise.resolve(null);
      const Ze = async function(ee, Me, Pe) {
        var ie;
        const me = null !== (ie = ee.textureOverrides) && void 0 !== ie ? ie : {},
          {
            id: Re,
            version: Ze
          } = ee.metaData,
          Se = Me && Re !== Be.o.CUSTOM,
          re = {};
        Se && (Oe = re);
        let Ie, De, be = Se ? await async function(ee, Me, Pe, Be) {
          const fe = Fe(ee, Me, Pe, Qe.c),
            Ee = Fe(ee, Me, Pe, Be),
            ge = await (0, Ne.h)((ee => ee === fe || ee === Ee));
          return null !== ge && (Be === Qe.c || ge.blockAtlasWidth <= Be) ? ge : null
        }(Re, Ze, de, Pe): null;
        if (null === be) {
          const {
            blockMetadata: ee,
            getDefaultTexture: Me,
            textureNameToIndex: Ee
          } = await (0, fe.j)(), Qe = (0, Ue.e)(ee, ((ee, Pe) => ({
            url: ue(me, Me, ee, "block" === Pe ? Ke.c.BLOCK : Ke.c.ITEM)
          }))), ge = await
          function(ee, Me, Pe, Be, fe, Ee) {
            return (0, ke.b)((Ne => Ne.WasmTextureWorker.generateRequired(ee, Me, Pe, Be, fe, Ee)))
          }(ee, Ee, Qe, Re === Be.b, Pe, de), ie = ge.assets;
          be = {
            ...ie,
            averageColors: {}
          }, Ie = ge.averageColors(), Se && (De = Ie.then((async ee => {
            null !== ee && Oe === re && await
            function(ee, Me, Pe, Be, fe) {
              return (0, Ne.k)(Fe(ee, Me, Be, fe), Pe)
            }(Re, Ze, {
              ...ie,
              averageColors: ee
            }, de, ge.layerCap)
          })))
        }
        return function(ee, Me) {
          var Pe, Be;
          let fe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Qe = ee.averageColors, 0 === Object.keys(null !== Qe && void 0 !== Qe ? Qe : {}).length ? null : ee.averageColors)),
            Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Qe;
          const Fe = null !== (Pe = Me.textureOverrides) && void 0 !== Pe ? Pe : {},
            Ue = null !== (Be = Me.modelOverrides) && void 0 !== Be ? Be : {},
            Ke = 0 === Object.keys(Ue).length ? {} : (0, Ee.refusedPackModels)((0, Ee.packDisplayName)(Me.metaData), Ue, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: ke,
              rotatedBlockTextures: ie
            } = ee,
            de = ee => {
              var Me, Pe;
              return null !== (Me = null !== (Pe = ke[ee]) && void 0 !== Pe ? Pe : ie[ee]) && void 0 !== Me ? Me : null
            };
          return {
            terrain: {
              atlasSheets: ee.blockAtlasArr,
              texture: de
            },
            sheetPixels: [...ee.blockAtlasPixels],
            heldUntil: Ne,
            sheetLayout: ee.imagesPerAtlas,
            sheetWidth: ee.blockAtlasWidth,
            armourAtlasUrl: ee.armourAtlas,
            texture: ee => {
              var Me, Pe;
              return null !== (Me = null !== (Pe = de(ee)) && void 0 !== Pe ? Pe : (0, ge.e)(Fe, ee)) && void 0 !== Me ? Me : null
            },
            model: ee => void 0 === Ke[ee] && Ue[ee] || null,
            averageColours: fe
          }
        }(be, ee, Ie, De)
      }(Re, null === ee.gameSource, Pe), Se = {
        pack: ee.pack,
        maxLayerWidth: Pe,
        assets: Ze
      };
      return me = Se, Ze.catch((() => {
        me === Se && (me = null)
      })), Ze
    }

    function ue(ee, Me, Be, fe) {
      const Ee = (0, ge.e)(ee, Be);
      if (Ee) return Ee;
      try {
        return Me(Be, fe).url
      } catch {
        return Pe(4765)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);