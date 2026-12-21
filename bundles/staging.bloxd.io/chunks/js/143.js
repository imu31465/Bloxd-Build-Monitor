export const id = 143;
export const ids = [143];
export const modules = {
  38798: (kk, Rk, jk) => {
    jk.d(Rk, {
      startHarnessShaderPack: () => Ak
    });
    var rk = jk(7891),
      Yk = jk(5760),
      Qk = jk(5744),
      wk = jk(10111),
      Tk = jk(5754),
      ck = jk(5713),
      yk = jk(5810),
      Uk = jk(10133);
    async function Ak(kk, Rk) {
      const {
        stored: jk,
        info: Ak
      } = await async function(kk, Rk) {
        const jk = await async function(kk) {
          const Rk = await fetch(kk);
          if (!Rk.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${Rk.status}`);
          const jk = await Rk.json();
          if (!(0, rk.m)(jk)) throw new Error(`The shader pack at ${kk} isn't a shader pack listing source`);
          return jk
        }(kk);
        if (!(0, Tk.l)(jk.apiVersion)) throw new Error(`The pack is for shader pack API version ${jk.apiVersion}; this build runs version ${Tk.e}`);
        const ck = {
            manifest: {
              apiVersion: jk.apiVersion,
              name: jk.name,
              author: jk.author,
              description: null,
              keepCircleShadows: !0 === jk.keepCircleShadows
            },
            files: jk.files,
            validation: null
          },
          Ak = {
            url: kk,
            name: jk.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Ck = (0, Yk.w)(jk.files);
        if ("string" === typeof Ck) return Ak.errors = [{
          file: null,
          line: 0,
          message: Ck
        }], {
          stored: ck,
          info: Ak
        };
        const Ek = await (0, wk.loadPageShaderPackCompiler)();
        if (!Ek) throw new Error("The shader pack compiler couldn't load");
        const Gk = await (0, Uk.j)(Ek, Ck);
        if (!Gk) throw new Error("No WebGPU device could validate the shader pack");
        if (Ak.errors = [...Gk.errors], Gk.ok) {
          const kk = Ek.lN(Ck, (0, yk.shaderPackTextures)());
          Ak.features = (0, Yk.s)(kk), Ak.runsInMode = (0, Qk.n)(kk.variants, Rk), Ak.programsInMode = Qk.d.filter((jk => (0, Qk.n)(kk.variants.filter((kk => kk.key.program === jk)), Rk)))
        }
        return {
          stored: {
            ...ck,
            validation: Gk
          },
          info: Ak
        }
      }(kk, Rk), [Ck] = Ak.errors;
      if (Ck) {
        const kk = null === Ck.file ? "" : `${Ck.file}:${Ck.line}: `,
          Rk = Ak.errors.length > 1 ? ` (${Ak.errors.length-1} more)` : "";
        return {
          info: Ak,
          problem: `The shader pack doesn't compile: ${kk}${Ck.message}${Rk}`
        }
      }
      return Ak.runsInMode ? ((0, ck.setHarnessUrlShaderPack)(jk, Rk), {
        info: Ak,
        problem: null
      }) : {
        info: Ak,
        problem: `The shader pack runs nothing in ${Rk} mode`
      }
    }
  },
  10133: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Uk,
      f: () => Ek,
      j: () => Ak
    });
    var rk = jk(5727),
      Yk = jk(10138),
      Qk = jk(10144),
      wk = jk(5810),
      Tk = jk(798);
    const ck = 100,
      yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Uk(kk) {
      var Rk;
      const jk = null !== (Rk = kk.warnings) && void 0 !== Rk ? Rk : [],
        rk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && yk.some((Rk => kk.message.includes(Rk))) && jk.some((Rk => Rk.file === kk.file && Rk.line === kk.line))));
      return rk ? {
        forWarnings: rk,
        errors: jk,
        warnings: []
      } : {
        forWarnings: rk,
        errors: kk.errors,
        warnings: jk
      }
    }

    function Ak(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
      return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
    }
    async function Ck(kk, Rk, jk, Yk) {
      if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
      const Qk = await
      function(kk) {
        return (0, Tk.d)(kk, "validate the shader pack")
      }(Yk);
      if (!Qk) return null;
      if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
      const wk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (Rk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Rk), null
        }
      }(Qk);
      if (!wk) return null;
      let ck = !1;
      wk.lost.then((() => {
        ck = !0
      }));
      try {
        const jk = await Promise.all(Rk.validationModules.map((Rk => async function(kk, Rk, jk) {
          Rk.pushErrorScope("validation");
          const rk = Rk.createShaderModule({
              code: jk.code
            }),
            Yk = Rk.popErrorScope(),
            {
              messages: Qk
            } = await rk.getCompilationInfo(),
            wk = Qk.filter((kk => "error" === kk.type)).map((Rk => kk.mapValidationMessage(jk, Rk))),
            Tk = await Yk;
          Tk && 0 === wk.length && wk.push({
            file: null,
            line: 0,
            message: Tk.message,
            variants: [jk.key]
          });
          return wk
        }(kk, wk, Rk))));
        return ck ? null : Gk(kk, kk.qN(jk.flat()), Rk)
      } catch (yk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", yk), null
      } finally {
        wk.destroy()
      }
    }
    async function Ek(kk, Rk) {
      var jk, rk;
      let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Rk.lN((0, Qk.storedShaderPackFiles)(kk), (0, wk.shaderPackTextures)());
      if (!(0, Qk.shaderPackNeedsCheck)(kk, Rk) || (0, Qk.isOtherApiVersion)(kk) || null !== (jk = kk.validation) && void 0 !== jk && jk.failedInGame) return kk;
      const yk = await Ck(Rk, ck(), (0, Yk.shippedPresetOf)(kk), (0, Tk.F)());
      if (!yk) return kk;
      const Uk = !1 === (null === (rk = kk.validation) || void 0 === rk ? void 0 : rk.ok) && !kk.validation.fromRecheck,
        Ak = {
          ...kk,
          validation: Uk ? yk : {
            ...yk,
            fromRecheck: !0
          }
        };
      return await (0, Qk.replaceShaderPack)(kk, Ak, Rk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ak
    }

    function Gk(kk, Rk, jk) {
      return {
        headerVersion: (0, Qk.pageShaderPackValidationVersion)(kk),
        ok: 0 === Rk.length,
        errors: Rk.slice(0, ck),
        moreErrors: Math.max(0, Rk.length - ck),
        offInStrict: jk.offInStrict,
        warnings: jk.warnings
      }
    }
  },
  7891: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => Sk,
      E: () => Qk,
      F: () => Tk,
      I: () => wk,
      L: () => rk,
      P: () => Ck,
      T: () => Uk,
      X: () => lk,
      Y: () => Ak,
      ab: () => yk,
      c: () => Lk,
      g: () => bk,
      i: () => Dk,
      m: () => Ek,
      n: () => dk,
      q: () => Gk,
      t: () => qk,
      x: () => ck,
      y: () => Yk
    });
    const rk = ["forest", "desert", "water", "night", "cave"];
    const Yk = {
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
      Qk = ["popular", "updated", "newest"],
      wk = 3,
      Tk = 32,
      ck = 300;

    function yk(kk, Rk) {
      return kk.slice(0, Rk).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Uk = 64,
      Ak = 512,
      Ck = 18e5;

    function Ek(kk) {
      const Rk = kk,
        jk = null === Rk || void 0 === Rk ? void 0 : Rk.files;
      return "number" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.apiVersion) && "string" === typeof Rk.name && (null === Rk.author || "string" === typeof Rk.author) && (void 0 === Rk.keepCircleShadows || "boolean" === typeof Rk.keepCircleShadows) && "object" === typeof jk && null !== jk && Object.values(jk).every((kk => "string" === typeof kk))
    }

    function Gk(kk, Rk) {
      return {
        apiVersion: Rk.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === Rk.keepCircleShadows
      }
    }
    const Lk = "Bloxdhub",
      Dk = "https://bloxdhub.com/shaders";

    function bk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const Bk = "Screenshot generation failed.",
      Ik = "Its screenshots couldn't be generated:";

    function dk(kk) {
      var Rk;
      return kk === Bk || null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ik)) && void 0 !== Rk && Rk
    }

    function lk(kk, Rk) {
      return `shaderPacks/${kk}/${Rk}.json`
    }

    function Sk(kk, Rk, jk, rk) {
      return null === Rk.renderId ? qk(kk, Rk.baselineVersion, jk, rk) : `${kk}/${function(kk,Rk,jk,rk){return`shaderPacks/${kk}/${Rk}/${jk}-${rk}.webp`}(Rk.packId,Rk.renderId,jk,rk)}`
    }

    function qk(kk, Rk, jk, rk) {
      return `${kk}/${function(kk,Rk,jk){return`shaderPacks/baseline/${kk}/${Rk}-${jk}.webp`}(Rk,jk,rk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);