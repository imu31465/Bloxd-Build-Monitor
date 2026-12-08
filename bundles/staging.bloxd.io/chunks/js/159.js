export const id = 159;
export const ids = [159];
export const modules = {
  36867: (PP, JP, RP) => {
    RP.d(JP, {
      startHarnessShaderPack: () => gP
    });
    var AP = RP(8653),
      fP = RP(5006),
      sP = RP(8741),
      SP = RP(8718),
      GP = RP(5002),
      lP = RP(4989),
      wP = RP(5037),
      IP = RP(8746);
    async function gP(PP, JP) {
      const {
        stored: RP,
        info: gP
      } = await async function(PP, JP) {
        const RP = await async function(PP) {
          const JP = await fetch(PP);
          if (!JP.ok) throw new Error(`Couldn't fetch the shader pack at ${PP}: HTTP ${JP.status}`);
          const RP = await JP.json();
          if (!(0, AP.h)(RP)) throw new Error(`The shader pack at ${PP} isn't a shader pack listing source`);
          return RP
        }(PP);
        if (!(0, GP.h)(RP.apiVersion)) throw new Error(`The pack is for shader pack API version ${RP.apiVersion}; this build runs version ${GP.b}`);
        const lP = {
            manifest: {
              apiVersion: RP.apiVersion,
              name: RP.name,
              author: RP.author,
              description: null,
              keepCircleShadows: !0 === RP.keepCircleShadows
            },
            files: RP.files,
            validation: null
          },
          gP = {
            url: PP,
            name: RP.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          jP = (0, fP.u)(RP.files);
        if ("string" === typeof jP) return gP.errors = [{
          file: null,
          line: 0,
          message: jP
        }], {
          stored: lP,
          info: gP
        };
        const vP = await (0, SP.loadPageShaderPackCompiler)();
        if (!vP) throw new Error("The shader pack compiler couldn't load");
        const yP = await (0, IP.f)(vP, jP, !1);
        if (!yP) throw new Error("No WebGPU device could validate the shader pack");
        if (gP.errors = [...yP.errors], yP.ok) {
          const PP = vP.gC(jP, (0, wP.shaderPackTextures)());
          gP.features = (0, fP.s)(PP), gP.runsInMode = (0, sP.s)(PP.variants, JP)
        }
        return {
          stored: {
            ...lP,
            validation: yP
          },
          info: gP
        }
      }(PP, JP), [jP] = gP.errors;
      if (jP) {
        const PP = null === jP.file ? "" : `${jP.file}:${jP.line}: `,
          JP = gP.errors.length > 1 ? ` (${gP.errors.length-1} more)` : "";
        return {
          info: gP,
          problem: `The shader pack doesn't compile: ${PP}${jP.message}${JP}`
        }
      }
      return gP.runsInMode ? ((0, lP.setHarnessUrlShaderPack)(RP, JP), {
        info: gP,
        problem: null
      }) : {
        info: gP,
        problem: `The shader pack runs nothing in ${JP} mode`
      }
    }
  },
  8653: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => sP,
      E: () => GP,
      H: () => SP,
      K: () => AP,
      N: () => jP,
      R: () => IP,
      U: () => nP,
      Y: () => gP,
      _: () => wP,
      b: () => zP,
      d: () => xP,
      f: () => pP,
      h: () => vP,
      k: () => ZP,
      o: () => yP,
      p: () => TP,
      t: () => lP,
      v: () => fP,
      x: () => DP
    });
    const AP = ["forest", "desert", "water", "night", "cave"];
    const fP = {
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
      sP = ["popular", "updated", "newest"],
      SP = 3,
      GP = 32,
      lP = 300;

    function wP(PP, JP) {
      return PP.slice(0, JP).replace(/[\uD800-\uDBFF]$/, "")
    }
    const IP = 64,
      gP = 512,
      jP = 18e5;

    function vP(PP) {
      const JP = PP,
        RP = null === JP || void 0 === JP ? void 0 : JP.files;
      return "number" === typeof(null === JP || void 0 === JP ? void 0 : JP.apiVersion) && "string" === typeof JP.name && (null === JP.author || "string" === typeof JP.author) && (void 0 === JP.keepCircleShadows || "boolean" === typeof JP.keepCircleShadows) && "object" === typeof RP && null !== RP && Object.values(RP).every((PP => "string" === typeof PP))
    }

    function yP(PP, JP) {
      return {
        apiVersion: JP.apiVersion,
        name: PP.name,
        author: PP.ownerName,
        description: PP.description || null,
        keepCircleShadows: !0 === JP.keepCircleShadows
      }
    }
    const zP = "Bloxdhub",
      pP = "https://bloxdhub.com/shaders";

    function xP(PP) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
    }
    const LP = "Screenshot generation failed.",
      HP = "Its screenshots couldn't be generated:";

    function ZP(PP) {
      var JP;
      return PP === LP || null !== (JP = null === PP || void 0 === PP ? void 0 : PP.startsWith(HP)) && void 0 !== JP && JP
    }

    function nP(PP, JP) {
      return `shaderPacks/${PP}/${JP}.json`
    }

    function DP(PP, JP, RP, AP) {
      return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
    }

    function TP(PP, JP, RP, AP) {
      return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);