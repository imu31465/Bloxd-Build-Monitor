export const id = 143;
export const ids = [143];
export const modules = {
  38568: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      startHarnessShaderPack: () => xe
    });
    var Me = Ne(7942),
      qe = Ne(5816),
      ye = Ne(5792),
      Ye = Ne(10217),
      te = Ne(5808),
      le = Ne(5762),
      se = Ne(5842),
      Qe = Ne(10244);
    async function xe(ee, Pe) {
      const {
        stored: Ne,
        info: xe
      } = await async function(ee, Pe) {
        const Ne = await async function(ee) {
          const Pe = await fetch(ee);
          if (!Pe.ok) throw new Error(`Couldn't fetch the shader pack at ${ee}: HTTP ${Pe.status}`);
          const Ne = await Pe.json();
          if (!(0, Me.m)(Ne)) throw new Error(`The shader pack at ${ee} isn't a shader pack listing source`);
          return Ne
        }(ee);
        if (!(0, te.i)(Ne.apiVersion)) throw new Error(`The pack is for shader pack API version ${Ne.apiVersion}; this build runs version ${te.e}`);
        const le = {
            manifest: {
              apiVersion: Ne.apiVersion,
              name: Ne.name,
              author: Ne.author,
              description: null,
              keepCircleShadows: !0 === Ne.keepCircleShadows
            },
            files: Ne.files,
            validation: null
          },
          xe = {
            url: ee,
            name: Ne.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Re = (0, qe.s)(Ne.files);
        if ("string" === typeof Re) return xe.errors = [{
          file: null,
          line: 0,
          message: Re
        }], {
          stored: le,
          info: xe
        };
        const Le = await (0, Ye.loadPageShaderPackCompiler)();
        if (!Le) throw new Error("The shader pack compiler couldn't load");
        const me = await (0, Qe.l)(Le, Re);
        if (!me) throw new Error("No WebGPU device could validate the shader pack");
        if (xe.errors = [...me.errors], me.ok) {
          const ee = Le.fn(Re, (0, se.shaderPackTextures)());
          xe.features = (0, qe.q)(ee), xe.runsInMode = (0, ye.p)(ee.variants, Pe), xe.programsInMode = ye.e.filter((Ne => (0, ye.p)(ee.variants.filter((ee => ee.key.program === Ne)), Pe)))
        }
        return {
          stored: {
            ...le,
            validation: me
          },
          info: xe
        }
      }(ee, Pe), [Re] = xe.errors;
      if (Re) {
        const ee = null === Re.file ? "" : `${Re.file}:${Re.line}: `,
          Pe = xe.errors.length > 1 ? ` (${xe.errors.length-1} more)` : "";
        return {
          info: xe,
          problem: `The shader pack doesn't compile: ${ee}${Re.message}${Pe}`
        }
      }
      return xe.runsInMode ? ((0, le.setHarnessUrlShaderPack)(Ne, Pe), {
        info: xe,
        problem: null
      }) : {
        info: xe,
        problem: `The shader pack runs nothing in ${Pe} mode`
      }
    }
  },
  10244: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      h: () => Le,
      l: () => xe
    });
    var Me = Ne(5773),
      qe = Ne(10251),
      ye = Ne(10258),
      Ye = Ne(5842),
      te = Ne(806);
    const le = 100,
      se = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
        Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
      return Me ? {
        forWarnings: Me,
        errors: Ne,
        warnings: []
      } : {
        forWarnings: Me,
        errors: ee.errors,
        warnings: Ne
      }
    }

    function xe(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
      return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
    }
    async function Re(ee, Pe, Ne, qe) {
      if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
      const ye = await
      function(ee) {
        return (0, te.c)(ee, "validate the shader pack")
      }(qe);
      if (!ye) return null;
      if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
      const Ye = await async function(ee) {
        try {
          return await ee.requestDevice()
        } catch (Pe) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pe), null
        }
      }(ye);
      if (!Ye) return null;
      let le = !1;
      Ye.lost.then((() => {
        le = !0
      }));
      try {
        const Ne = await Promise.all(Pe.validationModules.map((Pe => async function(ee, Pe, Ne) {
          Pe.pushErrorScope("validation");
          const Me = Pe.createShaderModule({
              code: Ne.code
            }),
            qe = Pe.popErrorScope(),
            {
              messages: ye
            } = await Me.getCompilationInfo(),
            Ye = ye.filter((ee => "error" === ee.type)).map((Pe => ee.mapValidationMessage(Ne, Pe))),
            te = await qe;
          te && 0 === Ye.length && Ye.push({
            file: null,
            line: 0,
            message: te.message,
            variants: [Ne.key]
          });
          return Ye
        }(ee, Ye, Pe))));
        return le ? null : me(ee, ee.PU(Ne.flat()), Pe)
      } catch (se) {
        return console.error("Couldn't validate the shader pack on WebGPU.", se), null
      } finally {
        Ye.destroy()
      }
    }
    async function Le(ee, Pe) {
      var Ne, Me;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pe.fn((0, ye.storedShaderPackFiles)(ee), (0, Ye.shaderPackTextures)());
      if (!(0, ye.shaderPackNeedsCheck)(ee, Pe) || (0, ye.isOtherApiVersion)(ee) || null !== (Ne = ee.validation) && void 0 !== Ne && Ne.failedInGame) return ee;
      const se = await Re(Pe, le(), (0, qe.shippedPresetOf)(ee), (0, te.y)());
      if (!se) return ee;
      const Qe = !1 === (null === (Me = ee.validation) || void 0 === Me ? void 0 : Me.ok) && !ee.validation.fromRecheck,
        xe = {
          ...ee,
          validation: Qe ? se : {
            ...se,
            fromRecheck: !0
          }
        };
      return await (0, ye.replaceShaderPack)(ee, xe, Pe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xe
    }

    function me(ee, Pe, Ne) {
      return {
        headerVersion: (0, ye.pageShaderPackValidationVersion)(ee),
        ok: 0 === Pe.length,
        errors: Pe.slice(0, le),
        moreErrors: Math.max(0, Pe.length - le),
        offInStrict: Ne.offInStrict,
        warnings: Ne.warnings
      }
    }
  },
  7942: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => ye,
      E: () => te,
      F: () => Ye,
      J: () => Me,
      L: () => Re,
      M: () => Qe,
      Q: () => Fe,
      R: () => xe,
      S: () => se,
      e: () => he,
      f: () => He,
      j: () => ue,
      m: () => Le,
      p: () => Ve,
      q: () => me,
      r: () => Ze,
      u: () => le,
      w: () => qe,
      z: () => Se
    });
    const Me = ["forest", "desert", "water", "night", "cave"];
    const qe = {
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
      ye = ["popular", "updated", "newest"],
      Ye = 3,
      te = 32,
      le = 300;

    function se(ee, Pe) {
      return ee.slice(0, Pe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Qe = 64,
      xe = 512,
      Re = 18e5;

    function Le(ee) {
      const Pe = ee,
        Ne = null === Pe || void 0 === Pe ? void 0 : Pe.files;
      return "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.apiVersion) && "string" === typeof Pe.name && (null === Pe.author || "string" === typeof Pe.author) && (void 0 === Pe.keepCircleShadows || "boolean" === typeof Pe.keepCircleShadows) && "object" === typeof Ne && null !== Ne && Object.values(Ne).every((ee => "string" === typeof ee))
    }

    function me(ee, Pe) {
      return {
        apiVersion: Pe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Pe.keepCircleShadows
      }
    }
    const he = "Bloxdhub",
      ue = "https://bloxdhub.com/shaders";

    function He(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Xe = "Screenshot generation failed.",
      de = "Its screenshots couldn't be generated:";

    function Ve(ee) {
      var Pe;
      return ee === Xe || null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsWith(de)) && void 0 !== Pe && Pe
    }

    function Fe(ee, Pe) {
      return `shaderPacks/${ee}/${Pe}.json`
    }

    function Se(ee, Pe, Ne, Me) {
      return null === Pe.renderId ? Ze(ee, Pe.baselineVersion, Ne, Me) : `${ee}/${function(ee,Pe,Ne,Me){return`shaderPacks/${ee}/${Pe}/${Ne}-${Me}.webp`}(Pe.packId,Pe.renderId,Ne,Me)}`
    }

    function Ze(ee, Pe, Ne, Me) {
      return `${ee}/${function(ee,Pe,Ne){return`shaderPacks/baseline/${ee}/${Pe}-${Ne}.webp`}(Pe,Ne,Me)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);