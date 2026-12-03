export const id = 153;
export const ids = [153];
export const modules = {
  36376: (II, RI, sI) => {
    sI.d(RI, {
      startHarnessShaderPack: () => AI
    });
    var WI = sI(8325),
      QI = sI(4532),
      TI = sI(8410),
      eI = sI(8387),
      gI = sI(4527),
      MI = sI(4503),
      OI = sI(4561),
      lI = sI(8413);
    async function AI(II, RI) {
      const {
        stored: sI,
        info: AI
      } = await async function(II, RI) {
        const sI = await async function(II) {
          const RI = await fetch(II);
          if (!RI.ok) throw new Error(`Couldn't fetch the shader pack at ${II}: HTTP ${RI.status}`);
          const sI = await RI.json();
          if (!(0, WI.m)(sI)) throw new Error(`The shader pack at ${II} isn't a shader pack listing source`);
          return sI
        }(II);
        if (!(0, gI.g)(sI.apiVersion)) throw new Error(`The pack is for shader pack API version ${sI.apiVersion}; this build runs version ${gI.b}`);
        const MI = {
            manifest: {
              apiVersion: sI.apiVersion,
              name: sI.name,
              author: sI.author,
              description: null,
              keepCircleShadows: !0 === sI.keepCircleShadows
            },
            files: sI.files,
            validation: null
          },
          AI = {
            url: II,
            name: sI.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          cI = (0, QI.u)(sI.files);
        if ("string" === typeof cI) return AI.errors = [{
          file: null,
          line: 0,
          message: cI
        }], {
          stored: MI,
          info: AI
        };
        const zI = await (0, eI.loadPageShaderPackCompiler)();
        if (!zI) throw new Error("The shader pack compiler couldn't load");
        const JI = await (0, lI.i)(zI, cI, !1);
        if (!JI) throw new Error("No WebGPU device could validate the shader pack");
        if (AI.errors = [...JI.errors], JI.ok) {
          const II = zI.bY(cI, (0, OI.shaderPackTextures)());
          AI.features = (0, QI.r)(II), AI.runsInMode = (0, TI.q)(II.variants, RI)
        }
        return {
          stored: {
            ...MI,
            validation: JI
          },
          info: AI
        }
      }(II, RI), [cI] = AI.errors;
      if (cI) {
        const II = null === cI.file ? "" : `${cI.file}:${cI.line}: `,
          RI = AI.errors.length > 1 ? ` (${AI.errors.length-1} more)` : "";
        return {
          info: AI,
          problem: `The shader pack doesn't compile: ${II}${cI.message}${RI}`
        }
      }
      return AI.runsInMode ? ((0, MI.setHarnessUrlShaderPack)(sI, RI), {
        info: AI,
        problem: null
      }) : {
        info: AI,
        problem: `The shader pack runs nothing in ${RI} mode`
      }
    }
  },
  8325: (II, RI, sI) => {
    sI.d(RI, {
      A: () => SI,
      C: () => TI,
      D: () => gI,
      G: () => eI,
      J: () => WI,
      L: () => cI,
      O: () => lI,
      Q: () => xI,
      S: () => AI,
      W: () => OI,
      c: () => qI,
      g: () => wI,
      i: () => XI,
      m: () => zI,
      o: () => bI,
      r: () => JI,
      v: () => HI,
      x: () => MI,
      y: () => QI
    });
    const WI = ["forest", "desert", "water", "night", "cave"];
    const QI = {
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
      TI = ["popular", "updated", "newest"],
      eI = 3,
      gI = 32,
      MI = 300;

    function OI(II, RI) {
      return II.slice(0, RI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const lI = 64,
      AI = 512,
      cI = 18e5;

    function zI(II) {
      const RI = II,
        sI = null === RI || void 0 === RI ? void 0 : RI.files;
      return "number" === typeof(null === RI || void 0 === RI ? void 0 : RI.apiVersion) && "string" === typeof RI.name && (null === RI.author || "string" === typeof RI.author) && (void 0 === RI.keepCircleShadows || "boolean" === typeof RI.keepCircleShadows) && "object" === typeof sI && null !== sI && Object.values(sI).every((II => "string" === typeof II))
    }

    function JI(II, RI) {
      return {
        apiVersion: RI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === RI.keepCircleShadows
      }
    }
    const qI = "Bloxdhub",
      XI = "https://bloxdhub.com/shaders";

    function wI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const EI = "Screenshot generation failed.",
      kI = "Its screenshots couldn't be generated:";

    function bI(II) {
      var RI;
      return II === EI || null !== (RI = null === II || void 0 === II ? void 0 : II.startsWith(kI)) && void 0 !== RI && RI
    }

    function xI(II, RI) {
      return `shaderPacks/${II}/${RI}.json`
    }

    function SI(II, RI, sI, WI) {
      return null === RI.renderId ? HI(II, RI.baselineVersion, sI, WI) : `${II}/${function(II,RI,sI,WI){return`shaderPacks/${II}/${RI}/${sI}-${WI}.webp`}(RI.packId,RI.renderId,sI,WI)}`
    }

    function HI(II, RI, sI, WI) {
      return `${II}/${function(II,RI,sI){return`shaderPacks/baseline/${II}/${RI}-${sI}.webp`}(RI,sI,WI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);