export const id = 64;
export const ids = [64, 305];
export const modules = {
  39113: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      packDisplayName: () => Ew,
      packModelMessage: () => Zw,
      packModelSummary: () => Ww,
      refusedPackModels: () => gw
    });
    var Fw = Uw(6097),
      Dw = Uw(6103);
    const uw = "DRACO",
      jw = 0,
      pw = 1,
      ow = 0,
      Lw = 1,
      Kw = 32768;

    function tw(ww) {
      const Pw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      let Uw = 0;
      const Fw = () => {
          if (Uw >= ww.byteLength) throw new RangeError("past the stream");
          return ww[Uw++]
        },
        Dw = () => {
          if (Uw + 4 > ww.byteLength) throw new RangeError("past the stream");
          const Fw = Pw.getUint32(Uw, !0);
          return Uw += 4, Fw
        },
        tw = () => {
          let ww = 0;
          for (let Pw = 0; Pw < 35; Pw += 7) {
            const Uw = Fw();
            if (ww += (127 & Uw) * 2 ** Pw, 0 === (128 & Uw)) return ww
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ww = 0; ww < uw.length; ww++)
          if (Fw() !== uw.charCodeAt(ww)) return null;
        const Pw = Fw(),
          ew = Fw(),
          Qw = Fw(),
          hw = Fw(),
          Ew = Fw() | Fw() << 8;
        if (2 !== Pw) return null;
        0 !== (Ew & Kw) && function(ww, Pw, Uw) {
          const Fw = () => {
              Pw(Uw())
            },
            Dw = () => {
              let Uw = 1,
                Dw = !0;
              for (; Uw > 0;) {
                Uw--, Dw || Fw(), Dw = !1;
                const uw = ww();
                for (let Uw = 0; Uw < uw; Uw++) Fw(), Pw(ww());
                Uw += ww()
              }
            },
            uw = ww();
          for (let jw = 0; jw < uw; jw++) ww(), Dw();
          Dw()
        }(tw, (Pw => {
          if (Uw + Pw > ww.byteLength) throw new RangeError("past the stream");
          Uw += Pw
        }), Fw);
        const Zw = ew < 2 ? Dw : tw;
        if (Qw === jw) return {
          faces: 0,
          vertices: Dw(),
          minor: ew
        };
        if (Qw !== pw) return null;
        if (hw === ow) {
          return {
            faces: Zw(),
            vertices: Zw(),
            minor: ew
          }
        }
        if (hw !== Lw) return null;
        Fw(), ew < 2 && tw();
        const gw = tw();
        return {
          faces: tw(),
          vertices: gw,
          minor: ew
        }
      } catch {
        return null
      }
    }

    function ew(ww, Pw, Uw) {
      var Fw, Dw;
      if (null === (Fw = null === (Dw = ww.extensionsUsed) || void 0 === Dw ? void 0 : Dw.includes("KHR_draco_mesh_compression")) || void 0 === Fw || !Fw) return null;
      for (const Ew of null !== (uw = ww.meshes) && void 0 !== uw ? uw : []) {
        var uw;
        for (const Fw of Ew.primitives) {
          var jw, pw, ow, Lw, Kw, ew;
          const Dw = null === (jw = Fw.extensions) || void 0 === jw ? void 0 : jw.KHR_draco_mesh_compression;
          if ("object" !== typeof Dw || null === Dw) continue;
          const uw = null === (pw = ww.bufferViews) || void 0 === pw ? void 0 : pw[Dw.bufferView];
          if (null === Pw || void 0 === uw) return Qw;
          const Ew = null !== (ow = uw.byteOffset) && void 0 !== ow ? ow : 0,
            Zw = tw(Pw.subarray(Ew, Ew + uw.byteLength));
          if (null === Zw && !Uw) continue;
          const gw = null !== (Lw = ww.accessors) && void 0 !== Lw ? Lw : [],
            Ww = null === (Kw = gw[Fw.attributes.POSITION]) || void 0 === Kw ? void 0 : Kw.count,
            nw = void 0 === Fw.indices ? 0 : null === (ew = gw[Fw.indices]) || void 0 === ew ? void 0 : ew.count;
          if (null === Zw || void 0 === Ww || void 0 === nw || 3 * Zw.faces !== nw || Zw.vertices > Ww) return Qw;
          if (Uw && Zw.minor < 2) return hw
        }
      }
      return null
    }
    const Qw = "has a Draco stream whose counts don't match its accessors",
      hw = "has a Draco stream too old to decode: export it again";

    function Ew(ww) {
      var Pw;
      return null !== (Pw = ww.name) && void 0 !== Pw ? Pw : ww.fromFolderName || ww.id
    }

    function Zw(ww, Pw, Uw) {
      return `Texture pack "${ww}": model "${Pw}" was not loaded because it ${Uw}. The default model is used instead.`
    }

    function gw(ww, Pw, Uw) {
      let {
        strictDraco: uw = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const jw = {};
      for (const [pw, ow] of Object.entries(Pw)) {
        let Pw;
        if (ow.startsWith("data:")) try {
          const ww = new Uint8Array((0, Dw.t)(ow));
          if (Pw = (0, Fw.c)(ww), null === Pw) {
            const {
              json: Uw,
              bin: Fw
            } = (0, Dw.x)(ww);
            Pw = ew(Uw, Fw, uw)
          }
        } catch {
          Pw = "is not a binary glTF 2.0 file"
        } else Pw = "loads data from outside the file";
        Pw && (jw[pw] = Pw, Uw && console.warn(Zw(ww, pw, Pw)))
      }
      return jw
    }

    function Ww(ww, Pw) {
      const Uw = Object.keys(Pw);
      if (0 === Uw.length) return null;
      if (1 === Uw.length) return Zw(ww, Uw[0], Pw[Uw[0]]);
      const Fw = Uw.map((ww => `"${ww}" ${Pw[ww]}`)).join("; ");
      return `Texture pack "${ww}": ${Uw.length} models were not loaded (${Fw}). The default models are used instead.`
    }
  },
  67106: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      packAssets: () => Ww
    });
    var Fw = Uw(3040),
      Dw = Uw(3022),
      uw = Uw(6092),
      jw = Uw(39113),
      pw = Uw(6125),
      ow = Uw(6153);

    function Lw(ww, Pw, Uw, Fw) {
      const Dw = `${(0,pw.d)(ww,Pw)}|sheets${Uw}`;
      return Fw === ow.c ? Dw : `${Dw}|layers${Fw}`
    }
    var Kw = Uw(6161),
      tw = Uw(6078),
      ew = Uw(6070),
      Qw = Uw(6131);
    var hw = Uw(56436);
    const Ew = 256;
    let Zw = null,
      gw = null;

    function Ww(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow.c;
      if ((null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.pack) === ww.pack && Zw.maxLayerWidth === Uw) return Zw.assets;
      const Ww = (0, hw.f)(ww.pack, (0, hw.k)(ww));
      if (null === Ww || !(0, Dw.k)(Ww)) return Promise.resolve(null);
      const sw = async function(ww, Pw, Uw) {
        var hw;
        const Zw = null !== (hw = ww.textureOverrides) && void 0 !== hw ? hw : {},
          {
            id: Ww,
            version: sw
          } = ww.metaData,
          aw = Pw && Ww !== Fw.o.CUSTOM,
          Aw = {};
        aw && (gw = Aw);
        let lw, dw, Hw = aw ? await async function(ww, Pw, Uw, Fw) {
          const Dw = Lw(ww, Pw, Uw, ow.c),
            uw = Lw(ww, Pw, Uw, Fw),
            jw = await (0, pw.k)((ww => ww === Dw || ww === uw));
          return null !== jw && (Fw === ow.c || jw.blockAtlasWidth <= Fw) ? jw : null
        }(Ww, sw, Ew, Uw): null;
        if (null === Hw) {
          const {
            blockMetadata: ww,
            getDefaultTexture: Pw,
            textureNameToIndex: uw
          } = await (0, Dw.p)(), jw = (0, tw.e)(ww, ((ww, Uw) => ({
            url: nw(Zw, Pw, ww, "block" === Uw ? ew.i.BLOCK : ew.i.ITEM)
          }))), ow = await
          function(ww, Pw, Uw, Fw, Dw, uw) {
            return (0, Qw.b)((jw => jw.WasmTextureWorker.generateRequired(ww, Pw, Uw, Fw, Dw, uw)))
          }(ww, uw, jw, Ww === Fw.c, Uw, Ew), Kw = ow.assets;
          Hw = {
            ...Kw,
            averageColors: {}
          }, lw = ow.averageColors(), aw && (dw = lw.then((async ww => {
            null !== ww && gw === Aw && await
            function(ww, Pw, Uw, Fw, Dw) {
              return (0, pw.p)(Lw(ww, Pw, Fw, Dw), Uw)
            }(Ww, sw, {
              ...Kw,
              averageColors: ww
            }, Ew, ow.layerCap)
          })))
        }
        return function(ww, Pw) {
          var Uw, Fw;
          let Dw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((ow = ww.averageColors, 0 === Object.keys(null !== ow && void 0 !== ow ? ow : {}).length ? null : ww.averageColors)),
            pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var ow;
          const Lw = null !== (Uw = Pw.textureOverrides) && void 0 !== Uw ? Uw : {},
            tw = null !== (Fw = Pw.modelOverrides) && void 0 !== Fw ? Fw : {},
            ew = 0 === Object.keys(tw).length ? {} : (0, jw.refusedPackModels)((0, jw.packDisplayName)(Pw.metaData), tw, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Qw,
              rotatedBlockTextures: hw
            } = ww,
            Ew = (0, uw.b)((ww => void 0 === ew[ww] && tw[ww] || null)),
            Zw = ww => {
              var Pw, Uw;
              return null !== (Pw = null !== (Uw = Qw[ww]) && void 0 !== Uw ? Uw : hw[ww]) && void 0 !== Pw ? Pw : null
            };
          return {
            terrain: {
              atlasSheets: ww.blockAtlasArr,
              texture: Zw
            },
            sheetPixels: [...ww.blockAtlasPixels],
            heldUntil: pw,
            sheetLayout: ww.imagesPerAtlas,
            sheetWidth: ww.blockAtlasWidth,
            armourAtlasUrl: ww.armourAtlas,
            texture: ww => {
              var Pw, Uw;
              return null !== (Pw = null !== (Uw = Zw(ww)) && void 0 !== Uw ? Uw : (0, Kw.f)(Lw, ww)) && void 0 !== Pw ? Pw : null
            },
            model: Ew,
            averageColours: Dw
          }
        }(Hw, ww, lw, dw)
      }(Ww, null === ww.gameSource, Uw), aw = {
        pack: ww.pack,
        maxLayerWidth: Uw,
        assets: sw
      };
      return Zw = aw, sw.catch((() => {
        Zw === aw && (Zw = null)
      })), sw
    }

    function nw(ww, Pw, Fw, Dw) {
      const uw = (0, Kw.b)(ww, Fw);
      if (uw) return uw;
      try {
        return Pw(Fw, Dw).url
      } catch {
        return Uw(6203)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);