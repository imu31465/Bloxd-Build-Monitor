export const id = 153;
export const ids = [153];
export const modules = {
  36523: (UU, uU, FU) => {
    FU.d(uU, {
      startHarnessShaderPack: () => oU
    });
    var tU = FU(8242),
      aU = FU(4605),
      gU = FU(8310),
      pU = FU(8287),
      nU = FU(4600),
      NU = FU(4578),
      dU = FU(4628),
      AU = FU(8314);
    async function oU(UU, uU) {
      const {
        stored: FU,
        info: oU
      } = await async function(UU, uU) {
        const FU = await async function(UU) {
          const uU = await fetch(UU);
          if (!uU.ok) throw new Error(`Couldn't fetch the shader pack at ${UU}: HTTP ${uU.status}`);
          const FU = await uU.json();
          if (!(0, tU.l)(FU)) throw new Error(`The shader pack at ${UU} isn't a shader pack listing source`);
          return FU
        }(UU);
        if (!(0, nU.i)(FU.apiVersion)) throw new Error(`The pack is for shader pack API version ${FU.apiVersion}; this build runs version ${nU.d}`);
        const NU = {
            manifest: {
              apiVersion: FU.apiVersion,
              name: FU.name,
              author: FU.author,
              description: null,
              keepCircleShadows: !0 === FU.keepCircleShadows
            },
            files: FU.files,
            validation: null
          },
          oU = {
            url: UU,
            name: FU.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          WU = (0, aU.p)(FU.files);
        if ("string" === typeof WU) return oU.errors = [{
          file: null,
          line: 0,
          message: WU
        }], {
          stored: NU,
          info: oU
        };
        const KU = await (0, pU.loadPageShaderPackCompiler)();
        if (!KU) throw new Error("The shader pack compiler couldn't load");
        const xU = await (0, AU.g)(KU, WU, !1);
        if (!xU) throw new Error("No WebGPU device could validate the shader pack");
        if (oU.errors = [...xU.errors], xU.ok) {
          const UU = KU.Jm(WU, (0, dU.shaderPackTextures)());
          oU.features = (0, aU.n)(UU), oU.runsInMode = (0, gU.q)(UU.variants, uU)
        }
        return {
          stored: {
            ...NU,
            validation: xU
          },
          info: oU
        }
      }(UU, uU), [WU] = oU.errors;
      if (WU) {
        const UU = null === WU.file ? "" : `${WU.file}:${WU.line}: `,
          uU = oU.errors.length > 1 ? ` (${oU.errors.length-1} more)` : "";
        return {
          info: oU,
          problem: `The shader pack doesn't compile: ${UU}${WU.message}${uU}`
        }
      }
      return oU.runsInMode ? ((0, NU.setHarnessUrlShaderPack)(FU, uU), {
        info: oU,
        problem: null
      }) : {
        info: oU,
        problem: `The shader pack runs nothing in ${uU} mode`
      }
    }
  },
  8242: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => gU,
      D: () => nU,
      E: () => pU,
      F: () => tU,
      J: () => WU,
      L: () => AU,
      O: () => iU,
      R: () => oU,
      S: () => dU,
      e: () => LU,
      h: () => bU,
      k: () => eU,
      l: () => KU,
      o: () => vU,
      q: () => xU,
      s: () => GU,
      v: () => NU,
      y: () => aU,
      z: () => sU
    });
    const tU = ["forest", "desert", "water", "night", "cave"];
    const aU = {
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
      gU = ["popular", "updated", "newest"],
      pU = 3,
      nU = 32,
      NU = 300;

    function dU(UU, uU) {
      return UU.slice(0, uU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const AU = 64,
      oU = 512,
      WU = 18e5;

    function KU(UU) {
      const uU = UU,
        FU = null === uU || void 0 === uU ? void 0 : uU.files;
      return "number" === typeof(null === uU || void 0 === uU ? void 0 : uU.apiVersion) && "string" === typeof uU.name && (null === uU.author || "string" === typeof uU.author) && (void 0 === uU.keepCircleShadows || "boolean" === typeof uU.keepCircleShadows) && "object" === typeof FU && null !== FU && Object.values(FU).every((UU => "string" === typeof UU))
    }

    function xU(UU, uU) {
      return {
        apiVersion: uU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === uU.keepCircleShadows
      }
    }
    const LU = "Bloxdhub",
      eU = "https://bloxdhub.com/shaders";

    function bU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const qU = "Screenshot generation failed.",
      CU = "Its screenshots couldn't be generated:";

    function vU(UU) {
      var uU;
      return UU === qU || null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(CU)) && void 0 !== uU && uU
    }

    function iU(UU, uU) {
      return `shaderPacks/${UU}/${uU}.json`
    }

    function sU(UU, uU, FU, tU) {
      return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
    }

    function GU(UU, uU, FU, tU) {
      return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);