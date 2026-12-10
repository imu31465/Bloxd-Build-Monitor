export const id = 59;
export const ids = [59, 266];
export const modules = {
  37614: (ff, tf, If) => {
    If.d(tf, {
      e: () => of,
      i: () => Xf,
      l: () => wf,
      p: () => nf,
      t: () => Ef,
      x: () => Lf,
      y: () => Cf,
      A: () => zf,
      D: () => uf,
      H: () => af,
      L: () => Df
    });
    const bf = 1179937895,
      ef = 1313821514;
    class Lf extends Error {
      constructor(ff) {
        super(`GLB refused: it ${ff}`), this.reason = ff, this.name = "GlbRefused"
      }
    }
    class nf extends Error {
      constructor(ff) {
        super(ff), this.name = "GlbError"
      }
    }
    class Ef extends nf {
      constructor(ff, tf, If) {
        super(`fetching ${ff} failed: ${0===tf?If:`${tf} ${If}`}`), this.status = tf
      }
    }

    function af(ff) {
      return Reflect.get(ff, "scene")
    }
    const df = 5130562,
      sf = "is not a binary glTF 2.0 file";

    function Df(ff) {
      var tf;
      const If = ff instanceof Uint8Array ? ff : new Uint8Array(ff),
        nf = function(ff) {
          const tf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
          if (ff.byteLength < 20 || tf.getUint32(0, !0) !== bf || 2 !== tf.getUint32(4, !0)) return null;
          const If = Math.min(tf.getUint32(8, !0), ff.byteLength),
            Lf = tf.getUint32(12, !0);
          if (tf.getUint32(16, !0) !== ef || 20 + Lf > If) return null;
          let nf;
          try {
            nf = JSON.parse((new TextDecoder).decode(ff.subarray(20, 20 + Lf)))
          } catch {
            return null
          }
          return "object" === typeof nf && null !== nf ? {
            json: nf,
            jsonEnd: 20 + Lf,
            length: If
          } : null
        }(If);
      if (null === nf) throw new Lf(sf);
      const Ef = nf.json,
        {
          jsonEnd: af,
          length: Df
        } = nf,
        zf = new DataView(If.buffer, If.byteOffset, If.byteLength);
      let uf = -1,
        Xf = 0;
      for (let bf = af; bf < Df;) {
        if (bf + 8 > Df) throw new Lf(sf);
        const ff = zf.getUint32(bf, !0),
          tf = zf.getUint32(bf + 4, !0);
        if (bf + 8 + ff > Df || tf === ef || tf === df && -1 !== uf) throw new Lf(sf);
        tf === df && (uf = bf + 8, Xf = ff), bf += 8 + ff
      }
      let of = null;
      const Cf = null === (tf = Ef.buffers) || void 0 === tf ? void 0 : tf[0];
      if (-1 !== uf && Cf && void 0 === Cf.uri) {
        if (!(Cf.byteLength >= 0) || Cf.byteLength > Xf) throw new Lf(sf);
        of = new Uint8Array(If.buffer, If.byteOffset + uf, Cf.byteLength)
      }
      return {
        json: Ef,
        bin: of,
        fileBytes: If.byteLength
      }
    }

    function zf(ff) {
      const tf = ff.slice(ff.indexOf(",") + 1),
        If = Uint8Array.fromBase64;
      if (If) return If(tf).buffer;
      const bf = atob(tf),
        ef = new Uint8Array(bf.length);
      for (let Lf = 0; Lf < bf.length; Lf++) ef[Lf] = bf.charCodeAt(Lf);
      return ef.buffer
    }
    async function uf(ff) {
      if (ff.startsWith("data:")) return zf(ff);
      const tf = await fetch(ff);
      if (!tf.ok) throw new Ef(ff, tf.status, tf.statusText);
      try {
        return await tf.arrayBuffer()
      } catch (If) {
        if (If instanceof TypeError) throw new Ef(ff, 0, `its download was cut off: ${If.message}`);
        throw If
      }
    }
    const Xf = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      of = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Cf = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      wf = [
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
  37601: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      packDisplayName: () => of,
      packModelMessage: () => Cf,
      packModelSummary: () => Uf,
      refusedPackModels: () => wf
    });
    var bf = If(37608),
      ef = If(37614);
    const Lf = "DRACO",
      nf = 0,
      Ef = 1,
      af = 0,
      df = 1,
      sf = 32768;

    function Df(ff) {
      const tf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
      let If = 0;
      const bf = () => {
          if (If >= ff.byteLength) throw new RangeError("past the stream");
          return ff[If++]
        },
        ef = () => {
          if (If + 4 > ff.byteLength) throw new RangeError("past the stream");
          const bf = tf.getUint32(If, !0);
          return If += 4, bf
        },
        Df = () => {
          let ff = 0;
          for (let tf = 0; tf < 35; tf += 7) {
            const If = bf();
            if (ff += (127 & If) * 2 ** tf, 0 === (128 & If)) return ff
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ff = 0; ff < Lf.length; ff++)
          if (bf() !== Lf.charCodeAt(ff)) return null;
        const tf = bf(),
          zf = bf(),
          uf = bf(),
          Xf = bf(),
          of = bf() | bf() << 8;
        if (2 !== tf) return null;
        0 !== (of & sf) && function(ff, tf, If) {
          const bf = () => {
              tf(If())
            },
            ef = () => {
              let If = 1,
                ef = !0;
              for (; If > 0;) {
                If--, ef || bf(), ef = !1;
                const Lf = ff();
                for (let If = 0; If < Lf; If++) bf(), tf(ff());
                If += ff()
              }
            },
            Lf = ff();
          for (let nf = 0; nf < Lf; nf++) ff(), ef();
          ef()
        }(Df, (tf => {
          if (If + tf > ff.byteLength) throw new RangeError("past the stream");
          If += tf
        }), bf);
        const Cf = zf < 2 ? ef : Df;
        if (uf === nf) return {
          faces: 0,
          vertices: ef(),
          minor: zf
        };
        if (uf !== Ef) return null;
        if (Xf === af) {
          return {
            faces: Cf(),
            vertices: Cf(),
            minor: zf
          }
        }
        if (Xf !== df) return null;
        bf(), zf < 2 && Df();
        const wf = Df();
        return {
          faces: Df(),
          vertices: wf,
          minor: zf
        }
      } catch {
        return null
      }
    }

    function zf(ff, tf, If) {
      var bf, ef;
      if (null === (bf = null === (ef = ff.extensionsUsed) || void 0 === ef ? void 0 : ef.includes("KHR_draco_mesh_compression")) || void 0 === bf || !bf) return null;
      for (const of of null !== (Lf = ff.meshes) && void 0 !== Lf ? Lf : []) {
        var Lf;
        for (const bf of of.primitives) {
          var nf, Ef, af, df, sf, zf;
          const ef = null === (nf = bf.extensions) || void 0 === nf ? void 0 : nf.KHR_draco_mesh_compression;
          if ("object" !== typeof ef || null === ef) continue;
          const Lf = null === (Ef = ff.bufferViews) || void 0 === Ef ? void 0 : Ef[ef.bufferView];
          if (null === tf || void 0 === Lf) return uf;
          const of = null !== (af = Lf.byteOffset) && void 0 !== af ? af : 0, Cf = Df(tf.subarray(of, of + Lf.byteLength));
          if (null === Cf && !If) continue;
          const wf = null !== (df = ff.accessors) && void 0 !== df ? df : [],
            Uf = null === (sf = wf[bf.attributes.POSITION]) || void 0 === sf ? void 0 : sf.count,
            Jf = void 0 === bf.indices ? 0 : null === (zf = wf[bf.indices]) || void 0 === zf ? void 0 : zf.count;
          if (null === Cf || void 0 === Uf || void 0 === Jf || 3 * Cf.faces !== Jf || Cf.vertices > Uf) return uf;
          if (If && Cf.minor < 2) return Xf
        }
      }
      return null
    }
    const uf = "has a Draco stream whose counts don't match its accessors",
      Xf = "has a Draco stream too old to decode: export it again";

    function of(ff) {
      var tf;
      return null !== (tf = ff.name) && void 0 !== tf ? tf : ff.fromFolderName || ff.id
    }

    function Cf(ff, tf, If) {
      return `Texture pack "${ff}": model "${tf}" was not loaded because it ${If}. The default model is used instead.`
    }

    function wf(ff, tf, If) {
      let {
        strictDraco: Lf = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const nf = {};
      for (const [Ef, af] of Object.entries(tf)) {
        let tf;
        if (af.startsWith("data:")) try {
          const ff = new Uint8Array((0, ef.A)(af));
          if (tf = (0, bf.d)(ff), null === tf) {
            const {
              json: If,
              bin: bf
            } = (0, ef.L)(ff);
            tf = zf(If, bf, Lf)
          }
        } catch {
          tf = "is not a binary glTF 2.0 file"
        } else tf = "loads data from outside the file";
        tf && (nf[Ef] = tf, If && console.warn(Cf(ff, Ef, tf)))
      }
      return nf
    }

    function Uf(ff, tf) {
      const If = Object.keys(tf);
      if (0 === If.length) return null;
      if (1 === If.length) return Cf(ff, If[0], tf[If[0]]);
      const bf = If.map((ff => `"${ff}" ${tf[ff]}`)).join("; ");
      return `Texture pack "${ff}": ${If.length} models were not loaded (${bf}). The default models are used instead.`
    }
  },
  64963: (ff, tf, If) => {
    If.d(tf, {
      packAssets: () => wf
    });
    var bf = If(2759),
      ef = If(2746),
      Lf = If(37601),
      nf = If(5511),
      Ef = If(5534);

    function af(ff, tf, If, bf) {
      const ef = `${(0,nf.c)(ff,tf)}|sheets${If}`;
      return bf === Ef.b ? ef : `${ef}|layers${bf}`
    }
    var df = If(5539),
      sf = If(5490),
      Df = If(5479),
      zf = If(5517);
    var uf = If(54256);
    const Xf = 256;
    let of = null, Cf = null;

    function wf(ff) {
      var tf;
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ef.b;
      if ((null === (tf = of) || void 0 === tf ? void 0 : tf.pack) === ff.pack && of.maxLayerWidth === If) return of.assets;
      const wf = (0, uf.e)(ff.pack, (0, uf.k)(ff));
      if (null === wf || !(0, ef.e)(wf)) return Promise.resolve(null);
      const Jf = async function(ff, tf, If) {
        var uf;
        const of = null !== (uf = ff.textureOverrides) && void 0 !== uf ? uf : {}, {
          id: wf,
          version: Jf
        } = ff.metaData, rf = tf && wf !== bf.m.CUSTOM, Tf = {};
        rf && (Cf = Tf);
        let Of, kf, Kf = rf ? await async function(ff, tf, If, bf) {
          const ef = af(ff, tf, If, Ef.b),
            Lf = af(ff, tf, If, bf),
            df = await (0, nf.g)((ff => ff === ef || ff === Lf));
          return null !== df && (bf === Ef.b || df.blockAtlasWidth <= bf) ? df : null
        }(wf, Jf, Xf, If): null;
        if (null === Kf) {
          const {
            blockMetadata: ff,
            getDefaultTexture: tf,
            textureNameToIndex: Lf
          } = await (0, ef.m)(), Ef = (0, sf.d)(ff, ((ff, If) => ({
            url: Uf(of, tf, ff, "block" === If ? Df.f.BLOCK : Df.f.ITEM)
          }))), df = await
          function(ff, tf, If, bf, ef, Lf) {
            return (0, zf.e)((nf => nf.WasmTextureWorker.generateRequired(ff, tf, If, bf, ef, Lf)))
          }(ff, Lf, Ef, wf === bf.b, If, Xf), uf = df.assets;
          Kf = {
            ...uf,
            averageColors: {}
          }, Of = df.averageColors(), rf && (kf = Of.then((async ff => {
            null !== ff && Cf === Tf && await
            function(ff, tf, If, bf, ef) {
              return (0, nf.l)(af(ff, tf, bf, ef), If)
            }(wf, Jf, {
              ...uf,
              averageColors: ff
            }, Xf, df.layerCap)
          })))
        }
        return function(ff, tf) {
          var If, bf;
          let ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Ef = ff.averageColors, 0 === Object.keys(null !== Ef && void 0 !== Ef ? Ef : {}).length ? null : ff.averageColors)),
            nf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Ef;
          const af = null !== (If = tf.textureOverrides) && void 0 !== If ? If : {},
            sf = null !== (bf = tf.modelOverrides) && void 0 !== bf ? bf : {},
            Df = 0 === Object.keys(sf).length ? {} : (0, Lf.refusedPackModels)((0, Lf.packDisplayName)(tf.metaData), sf, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: zf,
              rotatedBlockTextures: uf
            } = ff,
            Xf = ff => {
              var tf, If;
              return null !== (tf = null !== (If = zf[ff]) && void 0 !== If ? If : uf[ff]) && void 0 !== tf ? tf : null
            };
          return {
            terrain: {
              atlasSheets: ff.blockAtlasArr,
              texture: Xf
            },
            sheetPixels: [...ff.blockAtlasPixels],
            heldUntil: nf,
            sheetLayout: ff.imagesPerAtlas,
            sheetWidth: ff.blockAtlasWidth,
            armourAtlasUrl: ff.armourAtlas,
            texture: ff => {
              var tf, If;
              return null !== (tf = null !== (If = Xf(ff)) && void 0 !== If ? If : (0, df.c)(af, ff)) && void 0 !== tf ? tf : null
            },
            model: ff => void 0 === Df[ff] && sf[ff] || null,
            averageColours: ef
          }
        }(Kf, ff, Of, kf)
      }(wf, null === ff.gameSource, If), rf = {
        pack: ff.pack,
        maxLayerWidth: If,
        assets: Jf
      };
      return of = rf, Jf.catch((() => {
        of === rf && (of = null)
      })), Jf
    }

    function Uf(ff, tf, bf, ef) {
      const Lf = (0, df.c)(ff, bf);
      if (Lf) return Lf;
      try {
        return tf(bf, ef).url
      } catch {
        return If(5593)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);