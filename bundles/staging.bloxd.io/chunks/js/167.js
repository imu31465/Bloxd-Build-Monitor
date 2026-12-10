export const id = 167;
export const ids = [167, 303];
export const modules = {
  41808: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      installListedShaderPack: () => Df
    });
    var bf = If(8693),
      ef = If(5184),
      Lf = If(1387),
      nf = If(8747),
      Ef = If(5179),
      af = If(5175),
      df = If(8794),
      sf = If(8783);
    async function Df(ff) {
      const tf = await (0, nf.loadPageShaderPackCompiler)();
      if (null === tf) return {
        kind: "failed",
        reason: "compiler"
      };
      const If = await zf(ff, tf);
      return "failed" === If.kind ? If : await (0, df.saveShaderPack)(If.stored, tf) ? ((0, af.e)(), If) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function zf(ff, tf) {
      const If = await async function(ff) {
        let {
          packId: tf,
          sourceHash: If
        } = ff;
        try {
          const ff = await fetch(`${Lf.clientSideServerUrls.s3Url}/${(0,bf.S)(tf,If)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ff.ok) return console.error(`Failed to download shader pack ${tf} (${ff.status})`), null;
          const ef = await ff.json();
          return "object" !== typeof ef || null === ef ? (console.error(`Shader pack ${tf}'s source isn't an object`), null) : ef
        } catch (ef) {
          return console.error(`Failed to download shader pack ${tf}`, ef), null
        }
      }(ff);
      if (null === If) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: nf,
        keepCircleShadows: af
      } = If;
      if (!(0, Ef.g)(nf)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Df = (0, ef.v)(If.files);
      if ("string" === typeof Df) return console.error(`A listed shader pack breaks the pack rules: ${Df}`), {
        kind: "failed",
        reason: "invalid"
      };
      const zf = await (0, sf.i)(tf, Df, !1);
      if (!1 === (null === zf || void 0 === zf ? void 0 : zf.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const uf = {
        manifest: (0, bf.u)(ff, {
          apiVersion: nf,
          keepCircleShadows: af
        }),
        files: Df
      };
      return {
        kind: "loaded",
        stored: (0, df.toStoredShaderPack)(uf, zf, {
          packId: ff.packId,
          sourceHash: ff.sourceHash
        })
      }
    }
  },
  53214: (ff, tf, If) => {
    If.d(tf, {
      followListingUpdates: () => Xf
    });
    var bf = If(125),
      ef = If(22),
      Lf = If(1827),
      nf = If(1303),
      Ef = If(8747),
      af = If(5179),
      df = If(5175),
      sf = If(41808),
      Df = If(8794),
      zf = If(5194);
    const uf = ["apiVersion", "invalid", "errors"];
    async function Xf(ff, tf) {
      const If = await nf.userContextManager.getCurrentUserContext(),
        Xf = await Lf.d.getShaderPackVersions(If, [tf.packId]),
        of = function(ff, tf, If) {
          var bf;
          if (void 0 === If || "unlisted" === If.status) return {
            kind: "none"
          };
          if ("banned" === If.status) return {
            kind: "remove"
          };
          if (!(0, af.g)(If.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: ef,
            name: Lf,
            ownerName: nf,
            description: Ef
          } = If;
          return ef !== tf.sourceHash && ef !== tf.rejectedSourceHash ? {
            kind: "update",
            sourceHash: ef,
            name: Lf,
            ownerName: nf,
            description: Ef
          } : Lf !== ff.manifest.name || nf !== ff.manifest.author || (Ef || null) !== (null !== (bf = ff.manifest.description) && void 0 !== bf ? bf : null) ? {
            kind: "rename",
            name: Lf,
            ownerName: nf,
            description: Ef
          } : {
            kind: "none"
          }
        }(ff, tf, (0, bf.c)(Xf, tf.packId));
      if ("update" === of.kind && "landingPage" !== ef.c.get("gameState")) return !1;
      const Cf = "update" === of.kind || "rename" === of.kind,
        wf = Cf ? await (0, Ef.loadPageShaderPackCompiler)() : null;
      if (Cf && null === wf) return console.warn(`Didn't follow shader pack ${tf.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Uf = await async function(ff, tf, If, bf) {
        switch (If.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ff, manifest: {
                ...ff.manifest,
                name: If.name,
                author: If.ownerName,
                description: If.description || null
              }
            };
          case "update": {
            if (null === bf) return;
            const {
              sourceHash: ef,
              name: Lf,
              ownerName: nf,
              description: Ef
            } = If, af = await (0, sf.d)({
              packId: tf.packId,
              sourceHash: ef,
              name: Lf,
              ownerName: nf,
              description: Ef
            }, bf);
            if ("loaded" === af.kind && null !== af.stored.validation) return af.stored;
            const df = "failed" === af.kind ? af.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${tf.packId}: ${df}`), "failed" === af.kind && uf.includes(af.reason) ? {
              ...ff,
              listing: {
                ...tf,
                rejectedSourceHash: ef
              }
            } : void 0
          }
        }
      }(ff, tf, of, wf);
      return void 0 === Uf || (await (0, Df.replaceShaderPack)(ff, Uf, wf) ? (null !== Uf && Uf.files === ff.files || (0, df.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, zf.e)()) === JSON.stringify(ff)))
    }
  },
  8693: (ff, tf, If) => {
    If.d(tf, {
      C: () => ef,
      F: () => Of,
      G: () => Lf,
      H: () => Ef,
      J: () => nf,
      L: () => bf,
      N: () => zf,
      Q: () => sf,
      S: () => Tf,
      V: () => Df,
      Z: () => df,
      c: () => of,
      g: () => wf,
      j: () => Cf,
      m: () => uf,
      q: () => rf,
      u: () => Xf,
      w: () => kf,
      y: () => af
    });
    const bf = ["forest", "desert", "water", "night", "cave"];
    const ef = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Lf = ["popular", "updated", "newest"],
      nf = 3,
      Ef = 32,
      af = 300;

    function df(ff, tf) {
      return ff.slice(0, tf).replace(/[\uD800-\uDBFF]$/, "")
    }
    const sf = 64,
      Df = 512,
      zf = 18e5;

    function uf(ff) {
      const tf = ff,
        If = null === tf || void 0 === tf ? void 0 : tf.files;
      return "number" === typeof(null === tf || void 0 === tf ? void 0 : tf.apiVersion) && "string" === typeof tf.name && (null === tf.author || "string" === typeof tf.author) && (void 0 === tf.keepCircleShadows || "boolean" === typeof tf.keepCircleShadows) && "object" === typeof If && null !== If && Object.values(If).every((ff => "string" === typeof ff))
    }

    function Xf(ff, tf) {
      return {
        apiVersion: tf.apiVersion,
        name: ff.name,
        author: ff.ownerName,
        description: ff.description || null,
        keepCircleShadows: !0 === tf.keepCircleShadows
      }
    }
    const of = "Bloxdhub", Cf = "https://bloxdhub.com/shaders";

    function wf(ff) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ff)}`
    }
    const Uf = "Screenshot generation failed.",
      Jf = "Its screenshots couldn't be generated:";

    function rf(ff) {
      var tf;
      return ff === Uf || null !== (tf = null === ff || void 0 === ff ? void 0 : ff.startsWith(Jf)) && void 0 !== tf && tf
    }

    function Tf(ff, tf) {
      return `shaderPacks/${ff}/${tf}.json`
    }

    function Of(ff, tf, If, bf) {
      return null === tf.renderId ? kf(ff, tf.baselineVersion, If, bf) : `${ff}/${function(ff,tf,If,bf){return`shaderPacks/${ff}/${tf}/${If}-${bf}.webp`}(tf.packId,tf.renderId,If,bf)}`
    }

    function kf(ff, tf, If, bf) {
      return `${ff}/${function(ff,tf,If){return`shaderPacks/baseline/${ff}/${tf}-${If}.webp`}(tf,If,bf)}`
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);