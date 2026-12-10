export const id = 159;
export const ids = [159];
export const modules = {
  37212: (NN, nN, eN) => {
    eN.d(nN, {
      startHarnessShaderPack: () => rN
    });
    var tN = eN(9051),
      ON = eN(5292),
      VN = eN(9126),
      uN = eN(9100),
      KN = eN(5290),
      HN = eN(5279),
      FN = eN(5307),
      fN = eN(9130);
    async function rN(NN, nN) {
      const {
        stored: eN,
        info: rN
      } = await async function(NN, nN) {
        const eN = await async function(NN) {
          const nN = await fetch(NN);
          if (!nN.ok) throw new Error(`Couldn't fetch the shader pack at ${NN}: HTTP ${nN.status}`);
          const eN = await nN.json();
          if (!(0, tN.j)(eN)) throw new Error(`The shader pack at ${NN} isn't a shader pack listing source`);
          return eN
        }(NN);
        if (!(0, KN.e)(eN.apiVersion)) throw new Error(`The pack is for shader pack API version ${eN.apiVersion}; this build runs version ${KN.b}`);
        const HN = {
            manifest: {
              apiVersion: eN.apiVersion,
              name: eN.name,
              author: eN.author,
              description: null,
              keepCircleShadows: !0 === eN.keepCircleShadows
            },
            files: eN.files,
            validation: null
          },
          rN = {
            url: NN,
            name: eN.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          dN = (0, ON.r)(eN.files);
        if ("string" === typeof dN) return rN.errors = [{
          file: null,
          line: 0,
          message: dN
        }], {
          stored: HN,
          info: rN
        };
        const LN = await (0, uN.loadPageShaderPackCompiler)();
        if (!LN) throw new Error("The shader pack compiler couldn't load");
        const BN = await (0, fN.i)(LN, dN, !1);
        if (!BN) throw new Error("No WebGPU device could validate the shader pack");
        if (rN.errors = [...BN.errors], BN.ok) {
          const NN = LN.Tm(dN, (0, FN.shaderPackTextures)());
          rN.features = (0, ON.q)(NN), rN.runsInMode = (0, VN.p)(NN.variants, nN), rN.programsInMode = VN.c.filter((eN => (0, VN.p)(NN.variants.filter((NN => NN.key.program === eN)), nN)))
        }
        return {
          stored: {
            ...HN,
            validation: BN
          },
          info: rN
        }
      }(NN, nN), [dN] = rN.errors;
      if (dN) {
        const NN = null === dN.file ? "" : `${dN.file}:${dN.line}: `,
          nN = rN.errors.length > 1 ? ` (${rN.errors.length-1} more)` : "";
        return {
          info: rN,
          problem: `The shader pack doesn't compile: ${NN}${dN.message}${nN}`
        }
      }
      return rN.runsInMode ? ((0, HN.setHarnessUrlShaderPack)(eN, nN), {
        info: rN,
        problem: null
      }) : {
        info: rN,
        problem: `The shader pack runs nothing in ${nN} mode`
      }
    }
  },
  9051: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => KN,
      C: () => uN,
      F: () => tN,
      H: () => dN,
      L: () => fN,
      M: () => gN,
      O: () => rN,
      P: () => FN,
      b: () => jN,
      d: () => hN,
      f: () => TN,
      j: () => LN,
      l: () => YN,
      p: () => BN,
      t: () => iN,
      v: () => HN,
      w: () => ON,
      y: () => JN,
      z: () => VN
    });
    const tN = ["forest", "desert", "water", "night", "cave"];
    const ON = {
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
      VN = ["popular", "updated", "newest"],
      uN = 3,
      KN = 32,
      HN = 300;

    function FN(NN, nN) {
      return NN.slice(0, nN).replace(/[\uD800-\uDBFF]$/, "")
    }
    const fN = 64,
      rN = 512,
      dN = 18e5;

    function LN(NN) {
      const nN = NN,
        eN = null === nN || void 0 === nN ? void 0 : nN.files;
      return "number" === typeof(null === nN || void 0 === nN ? void 0 : nN.apiVersion) && "string" === typeof nN.name && (null === nN.author || "string" === typeof nN.author) && (void 0 === nN.keepCircleShadows || "boolean" === typeof nN.keepCircleShadows) && "object" === typeof eN && null !== eN && Object.values(eN).every((NN => "string" === typeof NN))
    }

    function BN(NN, nN) {
      return {
        apiVersion: nN.apiVersion,
        name: NN.name,
        author: NN.ownerName,
        description: NN.description || null,
        keepCircleShadows: !0 === nN.keepCircleShadows
      }
    }
    const jN = "Bloxdhub",
      TN = "https://bloxdhub.com/shaders";

    function hN(NN) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(NN)}`
    }
    const RN = "Screenshot generation failed.",
      XN = "Its screenshots couldn't be generated:";

    function YN(NN) {
      var nN;
      return NN === RN || null !== (nN = null === NN || void 0 === NN ? void 0 : NN.startsWith(XN)) && void 0 !== nN && nN
    }

    function gN(NN, nN) {
      return `shaderPacks/${NN}/${nN}.json`
    }

    function JN(NN, nN, eN, tN) {
      return null === nN.renderId ? iN(NN, nN.baselineVersion, eN, tN) : `${NN}/${function(NN,nN,eN,tN){return`shaderPacks/${NN}/${nN}/${eN}-${tN}.webp`}(nN.packId,nN.renderId,eN,tN)}`
    }

    function iN(NN, nN, eN, tN) {
      return `${NN}/${function(NN,nN,eN){return`shaderPacks/baseline/${NN}/${nN}-${eN}.webp`}(nN,eN,tN)}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);