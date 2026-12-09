export const id = 159;
export const ids = [159];
export const modules = {
  36873: (ee, Qe, je) => {
    je.d(Qe, {
      startHarnessShaderPack: () => Ke
    });
    var le = je(8588),
      Me = je(4986),
      ae = je(8677),
      Re = je(8649),
      ne = je(4982),
      Ye = je(4973),
      re = je(5014),
      oe = je(8683);
    async function Ke(ee, Qe) {
      const {
        stored: je,
        info: Ke
      } = await async function(ee, Qe) {
        const je = await async function(ee) {
          const Qe = await fetch(ee);
          if (!Qe.ok) throw new Error(`Couldn't fetch the shader pack at ${ee}: HTTP ${Qe.status}`);
          const je = await Qe.json();
          if (!(0, le.l)(je)) throw new Error(`The shader pack at ${ee} isn't a shader pack listing source`);
          return je
        }(ee);
        if (!(0, ne.g)(je.apiVersion)) throw new Error(`The pack is for shader pack API version ${je.apiVersion}; this build runs version ${ne.e}`);
        const Ye = {
            manifest: {
              apiVersion: je.apiVersion,
              name: je.name,
              author: je.author,
              description: null,
              keepCircleShadows: !0 === je.keepCircleShadows
            },
            files: je.files,
            validation: null
          },
          Ke = {
            url: ee,
            name: je.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          ie = (0, Me.y)(je.files);
        if ("string" === typeof ie) return Ke.errors = [{
          file: null,
          line: 0,
          message: ie
        }], {
          stored: Ye,
          info: Ke
        };
        const Ae = await (0, Re.loadPageShaderPackCompiler)();
        if (!Ae) throw new Error("The shader pack compiler couldn't load");
        const we = await (0, oe.h)(Ae, ie, !1);
        if (!we) throw new Error("No WebGPU device could validate the shader pack");
        if (Ke.errors = [...we.errors], we.ok) {
          const ee = Ae.Wk(ie, (0, re.shaderPackTextures)());
          Ke.features = (0, Me.u)(ee), Ke.runsInMode = (0, ae.r)(ee.variants, Qe)
        }
        return {
          stored: {
            ...Ye,
            validation: we
          },
          info: Ke
        }
      }(ee, Qe), [ie] = Ke.errors;
      if (ie) {
        const ee = null === ie.file ? "" : `${ie.file}:${ie.line}: `,
          Qe = Ke.errors.length > 1 ? ` (${Ke.errors.length-1} more)` : "";
        return {
          info: Ke,
          problem: `The shader pack doesn't compile: ${ee}${ie.message}${Qe}`
        }
      }
      return Ke.runsInMode ? ((0, Ye.setHarnessUrlShaderPack)(je, Qe), {
        info: Ke,
        problem: null
      }) : {
        info: Ke,
        problem: `The shader pack runs nothing in ${Qe} mode`
      }
    }
  },
  8588: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ae,
      F: () => ne,
      I: () => Re,
      K: () => le,
      N: () => ie,
      R: () => oe,
      U: () => ve,
      W: () => Ke,
      _: () => re,
      d: () => fe,
      f: () => Pe,
      i: () => Ne,
      l: () => Ae,
      n: () => ce,
      o: () => we,
      q: () => he,
      r: () => Ye,
      u: () => Me,
      y: () => Se
    });
    const le = ["forest", "desert", "water", "night", "cave"];
    const Me = {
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
      ae = ["popular", "updated", "newest"],
      Re = 3,
      ne = 32,
      Ye = 300;

    function re(ee, Qe) {
      return ee.slice(0, Qe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const oe = 64,
      Ke = 512,
      ie = 18e5;

    function Ae(ee) {
      const Qe = ee,
        je = null === Qe || void 0 === Qe ? void 0 : Qe.files;
      return "number" === typeof(null === Qe || void 0 === Qe ? void 0 : Qe.apiVersion) && "string" === typeof Qe.name && (null === Qe.author || "string" === typeof Qe.author) && (void 0 === Qe.keepCircleShadows || "boolean" === typeof Qe.keepCircleShadows) && "object" === typeof je && null !== je && Object.values(je).every((ee => "string" === typeof ee))
    }

    function we(ee, Qe) {
      return {
        apiVersion: Qe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Qe.keepCircleShadows
      }
    }
    const fe = "Bloxdhub",
      Ne = "https://bloxdhub.com/shaders";

    function Pe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const me = "Screenshot generation failed.",
      pe = "Its screenshots couldn't be generated:";

    function ce(ee) {
      var Qe;
      return ee === me || null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.startsWith(pe)) && void 0 !== Qe && Qe
    }

    function ve(ee, Qe) {
      return `shaderPacks/${ee}/${Qe}.json`
    }

    function Se(ee, Qe, je, le) {
      return null === Qe.renderId ? he(ee, Qe.baselineVersion, je, le) : `${ee}/${function(ee,Qe,je,le){return`shaderPacks/${ee}/${Qe}/${je}-${le}.webp`}(Qe.packId,Qe.renderId,je,le)}`
    }

    function he(ee, Qe, je, le) {
      return `${ee}/${function(ee,Qe,je){return`shaderPacks/baseline/${ee}/${Qe}-${je}.webp`}(Qe,je,le)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);