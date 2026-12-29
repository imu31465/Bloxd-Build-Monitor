export const id = 201;
export const ids = [201];
export const modules = {
  55303: (kk, ek, Ck) => {
    Ck.d(ek, {
      startHarnessShaderPack: () => dk
    });
    var Xk = Ck(11114),
      Sk = Ck(8863),
      Tk = Ck(6484),
      wk = Ck(11167),
      ik = Ck(8856),
      Gk = Ck(42894),
      Vk = Ck(11176),
      Yk = Ck(11187);
    async function dk(kk, ek) {
      const {
        stored: Ck,
        info: dk
      } = await async function(kk, ek) {
        const Ck = await async function(kk) {
          const ek = await fetch(kk);
          if (!ek.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${ek.status}`);
          const Ck = await ek.json();
          if (!(0, Xk.m)(Ck)) throw new Error(`The shader pack at ${kk} isn't a shader pack listing source`);
          return Ck
        }(kk);
        if (!(0, ik.e)(Ck.apiVersion)) throw new Error(`The pack is for shader pack API version ${Ck.apiVersion}; this build runs version ${ik.b}`);
        const Gk = {
            manifest: {
              apiVersion: Ck.apiVersion,
              name: Ck.name,
              author: Ck.author,
              description: null,
              keepCircleShadows: !0 === Ck.keepCircleShadows
            },
            files: Ck.files,
            validation: null
          },
          dk = {
            url: kk,
            name: Ck.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          uk = (0, Sk.w)(Ck.files);
        if ("string" === typeof uk) return dk.errors = [{
          file: null,
          line: 0,
          message: uk
        }], {
          stored: Gk,
          info: dk
        };
        const Kk = await (0, wk.loadPageShaderPackCompiler)();
        if (!Kk) throw new Error("The shader pack compiler couldn't load");
        const Qk = await (0, Yk.j)(Kk, uk);
        if (!Qk) throw new Error("No WebGPU device could validate the shader pack");
        if (dk.errors = [...Qk.errors], Qk.ok) {
          const kk = Kk.Wm(uk, (0, Vk.shaderPackTextures)());
          dk.features = (0, Sk.t)(kk), dk.runsInMode = (0, Tk.r)(kk.variants, ek), dk.programsInMode = Tk.c.filter((Ck => (0, Tk.r)(kk.variants.filter((kk => kk.key.program === Ck)), ek)))
        }
        return {
          stored: {
            ...Gk,
            validation: Qk
          },
          info: dk
        }
      }(kk, ek), [uk] = dk.errors;
      if (uk) {
        const kk = null === uk.file ? "" : `${uk.file}:${uk.line}: `,
          ek = dk.errors.length > 1 ? ` (${dk.errors.length-1} more)` : "";
        return {
          info: dk,
          problem: `The shader pack doesn't compile: ${kk}${uk.message}${ek}`
        }
      }
      return dk.runsInMode ? ((0, Gk.setHarnessUrlShaderPack)(Ck, ek), {
        info: dk,
        problem: null
      }) : {
        info: dk,
        problem: `The shader pack runs nothing in ${ek} mode`
      }
    }
  },
  11187: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      f: () => Kk,
      j: () => dk
    });
    var Xk = Ck(6471),
      Sk = Ck(11193),
      Tk = Ck(11200),
      wk = Ck(11176),
      ik = Ck(775);
    const Gk = 100,
      Vk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.warnings) && void 0 !== ek ? ek : [],
        Xk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && Vk.some((ek => kk.message.includes(ek))) && Ck.some((ek => ek.file === kk.file && ek.line === kk.line))));
      return Xk ? {
        forWarnings: Xk,
        errors: Ck,
        warnings: []
      } : {
        forWarnings: Xk,
        errors: kk.errors,
        warnings: Ck
      }
    }

    function dk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ik.z)();
      return uk(kk, kk.Wm(ek, (0, wk.shaderPackTextures)()), Ck, Xk)
    }
    async function uk(kk, ek, Ck, Sk) {
      if (ek.errors.length > 0) return Qk(kk, ek.errors, ek);
      const Tk = await
      function(kk) {
        return (0, ik.e)(kk, "validate the shader pack")
      }(Sk);
      if (!Tk) return null;
      if (void 0 !== Ck && (0, Xk.v)(Ck)) return Qk(kk, [], ek);
      const wk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (ek) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ek), null
        }
      }(Tk);
      if (!wk) return null;
      let Gk = !1;
      wk.lost.then((() => {
        Gk = !0
      }));
      try {
        const Ck = await Promise.all(ek.validationModules.map((ek => async function(kk, ek, Ck) {
          ek.pushErrorScope("validation");
          const Xk = ek.createShaderModule({
              code: Ck.code
            }),
            Sk = ek.popErrorScope(),
            {
              messages: Tk
            } = await Xk.getCompilationInfo(),
            wk = Tk.filter((kk => "error" === kk.type)).map((ek => kk.mapValidationMessage(Ck, ek))),
            ik = await Sk;
          ik && 0 === wk.length && wk.push({
            file: null,
            line: 0,
            message: ik.message,
            variants: [Ck.key]
          });
          return wk
        }(kk, wk, ek))));
        return Gk ? null : Qk(kk, kk.kN(Ck.flat()), ek)
      } catch (Vk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Vk), null
      } finally {
        wk.destroy()
      }
    }
    async function Kk(kk, ek) {
      var Ck, Xk;
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ek.Wm((0, Tk.storedShaderPackFiles)(kk), (0, wk.shaderPackTextures)());
      if (!(0, Tk.shaderPackNeedsCheck)(kk, ek) || (0, Tk.isOtherApiVersion)(kk) || null !== (Ck = kk.validation) && void 0 !== Ck && Ck.failedInGame) return kk;
      const Vk = await uk(ek, Gk(), (0, Sk.shippedPresetOf)(kk), (0, ik.z)());
      if (!Vk) return kk;
      const Yk = !1 === (null === (Xk = kk.validation) || void 0 === Xk ? void 0 : Xk.ok) && !kk.validation.fromRecheck,
        dk = {
          ...kk,
          validation: Yk ? Vk : {
            ...Vk,
            fromRecheck: !0
          }
        };
      return await (0, Tk.replaceShaderPack)(kk, dk, ek) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), dk
    }

    function Qk(kk, ek, Ck) {
      return {
        headerVersion: (0, Tk.pageShaderPackValidationVersion)(kk),
        ok: 0 === ek.length,
        errors: ek.slice(0, Gk),
        moreErrors: Math.max(0, ek.length - Gk),
        offInStrict: Ck.offInStrict,
        warnings: Ck.warnings
      }
    }
  },
  11114: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => Gk,
      E: () => Sk,
      H: () => Rk,
      L: () => Tk,
      O: () => ik,
      R: () => wk,
      T: () => Xk,
      V: () => uk,
      Y: () => Yk,
      Z: () => Uk,
      _: () => dk,
      bb: () => Vk,
      e: () => Jk,
      g: () => xk,
      i: () => Pk,
      m: () => Kk,
      q: () => yk,
      u: () => Qk,
      y: () => lk
    });
    const Xk = ["forest", "desert", "water", "night", "cave"];
    const Sk = {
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
      Tk = ["popular", "updated", "newest"],
      wk = 3,
      ik = 32,
      Gk = 300;

    function Vk(kk, ek) {
      return kk.slice(0, ek).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Yk = 64,
      dk = 512,
      uk = 18e5;

    function Kk(kk) {
      const ek = kk,
        Ck = null === ek || void 0 === ek ? void 0 : ek.files;
      return "number" === typeof(null === ek || void 0 === ek ? void 0 : ek.apiVersion) && "string" === typeof ek.name && (null === ek.author || "string" === typeof ek.author) && (void 0 === ek.keepCircleShadows || "boolean" === typeof ek.keepCircleShadows) && "object" === typeof Ck && null !== Ck && Object.values(Ck).every((kk => "string" === typeof kk))
    }

    function Qk(kk, ek) {
      return {
        apiVersion: ek.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === ek.keepCircleShadows
      }
    }
    const Jk = "Bloxdhub",
      Pk = "https://bloxdhub.com/shaders";

    function xk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const ck = "Screenshot generation failed.",
      Ak = "Its screenshots couldn't be generated:";

    function yk(kk) {
      var ek;
      return kk === ck || null !== (ek = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ak)) && void 0 !== ek && ek
    }

    function Uk(kk, ek) {
      return `shaderPacks/${kk}/${ek}.json`
    }

    function Rk(kk, ek, Ck, Xk) {
      return null === ek.renderId ? lk(kk, ek.baselineVersion, Ck, Xk) : `${kk}/${function(kk,ek,Ck,Xk){return`shaderPacks/${kk}/${ek}/${Ck}-${Xk}.webp`}(ek.packId,ek.renderId,Ck,Xk)}`
    }

    function lk(kk, ek, Ck, Xk) {
      return `${kk}/${function(kk,ek,Ck){return`shaderPacks/baseline/${kk}/${ek}-${Ck}.webp`}(ek,Ck,Xk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);