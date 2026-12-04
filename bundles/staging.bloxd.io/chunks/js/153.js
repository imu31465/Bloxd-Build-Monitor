export const id = 153;
export const ids = [153];
export const modules = {
  36213: (FF, cF, IF) => {
    IF.d(cF, {
      startHarnessShaderPack: () => GF
    });
    var KF = IF(8377),
      sF = IF(4446),
      AF = IF(8443),
      uF = IF(8422),
      iF = IF(4443),
      bF = IF(4430),
      oF = IF(4476),
      rF = IF(8449);
    async function GF(FF, cF) {
      const {
        stored: IF,
        info: GF
      } = await async function(FF, cF) {
        const IF = await async function(FF) {
          const cF = await fetch(FF);
          if (!cF.ok) throw new Error(`Couldn't fetch the shader pack at ${FF}: HTTP ${cF.status}`);
          const IF = await cF.json();
          if (!(0, KF.l)(IF)) throw new Error(`The shader pack at ${FF} isn't a shader pack listing source`);
          return IF
        }(FF);
        if (!(0, iF.i)(IF.apiVersion)) throw new Error(`The pack is for shader pack API version ${IF.apiVersion}; this build runs version ${iF.e}`);
        const bF = {
            manifest: {
              apiVersion: IF.apiVersion,
              name: IF.name,
              author: IF.author,
              description: null,
              keepCircleShadows: !0 === IF.keepCircleShadows
            },
            files: IF.files,
            validation: null
          },
          GF = {
            url: FF,
            name: IF.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          kF = (0, sF.s)(IF.files);
        if ("string" === typeof kF) return GF.errors = [{
          file: null,
          line: 0,
          message: kF
        }], {
          stored: bF,
          info: GF
        };
        const QF = await (0, uF.loadPageShaderPackCompiler)();
        if (!QF) throw new Error("The shader pack compiler couldn't load");
        const YF = await (0, rF.i)(QF, kF, !1);
        if (!YF) throw new Error("No WebGPU device could validate the shader pack");
        if (GF.errors = [...YF.errors], YF.ok) {
          const FF = QF.bZ(kF, (0, oF.shaderPackTextures)());
          GF.features = (0, sF.q)(FF), GF.runsInMode = (0, AF.n)(FF.variants, cF)
        }
        return {
          stored: {
            ...bF,
            validation: YF
          },
          info: GF
        }
      }(FF, cF), [kF] = GF.errors;
      if (kF) {
        const FF = null === kF.file ? "" : `${kF.file}:${kF.line}: `,
          cF = GF.errors.length > 1 ? ` (${GF.errors.length-1} more)` : "";
        return {
          info: GF,
          problem: `The shader pack doesn't compile: ${FF}${kF.message}${cF}`
        }
      }
      return GF.runsInMode ? ((0, bF.setHarnessUrlShaderPack)(IF, cF), {
        info: GF,
        problem: null
      }) : {
        info: GF,
        problem: `The shader pack runs nothing in ${cF} mode`
      }
    }
  },
  8377: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => AF,
      F: () => iF,
      I: () => uF,
      L: () => KF,
      P: () => kF,
      Q: () => rF,
      S: () => RF,
      V: () => GF,
      Z: () => oF,
      d: () => zF,
      h: () => JF,
      j: () => BF,
      l: () => QF,
      o: () => tF,
      p: () => YF,
      q: () => fF,
      t: () => bF,
      w: () => sF,
      z: () => pF
    });
    const KF = ["forest", "desert", "water", "night", "cave"];
    const sF = {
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
      AF = ["popular", "updated", "newest"],
      uF = 3,
      iF = 32,
      bF = 300;

    function oF(FF, cF) {
      return FF.slice(0, cF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const rF = 64,
      GF = 512,
      kF = 18e5;

    function QF(FF) {
      const cF = FF,
        IF = null === cF || void 0 === cF ? void 0 : cF.files;
      return "number" === typeof(null === cF || void 0 === cF ? void 0 : cF.apiVersion) && "string" === typeof cF.name && (null === cF.author || "string" === typeof cF.author) && (void 0 === cF.keepCircleShadows || "boolean" === typeof cF.keepCircleShadows) && "object" === typeof IF && null !== IF && Object.values(IF).every((FF => "string" === typeof FF))
    }

    function YF(FF, cF) {
      return {
        apiVersion: cF.apiVersion,
        name: FF.name,
        author: FF.ownerName,
        description: FF.description || null,
        keepCircleShadows: !0 === cF.keepCircleShadows
      }
    }
    const zF = "Bloxdhub",
      BF = "https://bloxdhub.com/shaders";

    function JF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const SF = "Screenshot generation failed.",
      VF = "Its screenshots couldn't be generated:";

    function tF(FF) {
      var cF;
      return FF === SF || null !== (cF = null === FF || void 0 === FF ? void 0 : FF.startsWith(VF)) && void 0 !== cF && cF
    }

    function RF(FF, cF) {
      return `shaderPacks/${FF}/${cF}.json`
    }

    function pF(FF, cF, IF, KF) {
      return null === cF.renderId ? fF(FF, cF.baselineVersion, IF, KF) : `${FF}/${function(FF,cF,IF,KF){return`shaderPacks/${FF}/${cF}/${IF}-${KF}.webp`}(cF.packId,cF.renderId,IF,KF)}`
    }

    function fF(FF, cF, IF, KF) {
      return `${FF}/${function(FF,cF,IF){return`shaderPacks/baseline/${FF}/${cF}-${IF}.webp`}(cF,IF,KF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);