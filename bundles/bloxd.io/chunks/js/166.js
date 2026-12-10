export const id = 166;
export const ids = [166];
export const modules = {
  37142: (ff, tf, If) => {
    If.d(tf, {
      startHarnessShaderPack: () => Df
    });
    var bf = If(8693),
      ef = If(5184),
      Lf = If(8776),
      nf = If(8747),
      Ef = If(5179),
      af = If(5163),
      df = If(5205),
      sf = If(8783);
    async function Df(ff, tf) {
      const {
        stored: If,
        info: Df
      } = await async function(ff, tf) {
        const If = await async function(ff) {
          const tf = await fetch(ff);
          if (!tf.ok) throw new Error(`Couldn't fetch the shader pack at ${ff}: HTTP ${tf.status}`);
          const If = await tf.json();
          if (!(0, bf.m)(If)) throw new Error(`The shader pack at ${ff} isn't a shader pack listing source`);
          return If
        }(ff);
        if (!(0, Ef.g)(If.apiVersion)) throw new Error(`The pack is for shader pack API version ${If.apiVersion}; this build runs version ${Ef.c}`);
        const af = {
            manifest: {
              apiVersion: If.apiVersion,
              name: If.name,
              author: If.author,
              description: null,
              keepCircleShadows: !0 === If.keepCircleShadows
            },
            files: If.files,
            validation: null
          },
          Df = {
            url: ff,
            name: If.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          zf = (0, ef.v)(If.files);
        if ("string" === typeof zf) return Df.errors = [{
          file: null,
          line: 0,
          message: zf
        }], {
          stored: af,
          info: Df
        };
        const uf = await (0, nf.loadPageShaderPackCompiler)();
        if (!uf) throw new Error("The shader pack compiler couldn't load");
        const Xf = await (0, sf.i)(uf, zf, !1);
        if (!Xf) throw new Error("No WebGPU device could validate the shader pack");
        if (Df.errors = [...Xf.errors], Xf.ok) {
          const ff = uf.rR(zf, (0, df.shaderPackTextures)());
          Df.features = (0, ef.r)(ff), Df.runsInMode = (0, Lf.p)(ff.variants, tf), Df.programsInMode = Lf.c.filter((If => (0, Lf.p)(ff.variants.filter((ff => ff.key.program === If)), tf)))
        }
        return {
          stored: {
            ...af,
            validation: Xf
          },
          info: Df
        }
      }(ff, tf), [zf] = Df.errors;
      if (zf) {
        const ff = null === zf.file ? "" : `${zf.file}:${zf.line}: `,
          tf = Df.errors.length > 1 ? ` (${Df.errors.length-1} more)` : "";
        return {
          info: Df,
          problem: `The shader pack doesn't compile: ${ff}${zf.message}${tf}`
        }
      }
      return Df.runsInMode ? ((0, af.setHarnessUrlShaderPack)(If, tf), {
        info: Df,
        problem: null
      }) : {
        info: Df,
        problem: `The shader pack runs nothing in ${tf} mode`
      }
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