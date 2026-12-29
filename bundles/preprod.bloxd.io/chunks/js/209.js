export const id = 209;
export const ids = [209];
export const modules = {
  55278: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      compilePagePack: () => Yk,
      prefetchCompiler: () => Gk,
      reconcileHint: () => Vk
    });
    var Xk = Ck(11167),
      Sk = Ck(11200),
      Tk = Ck(11176),
      wk = Ck(11187),
      ik = Ck(11193);

    function Gk() {
      (0, Xk.loadPageShaderPackCompiler)()
    }
    async function Vk() {
      const kk = await (0, Xk.loadPageShaderPackCompiler)();
      await (kk ? (0, Sk.reconcileStoredShaderPackHint)(kk) : (0, Sk.forgetShaderPackActiveHint)())
    }
    async function Yk(kk) {
      var ek;
      const Ck = await (0, Xk.loadPageShaderPackCompiler)();
      if (!Ck) return {
        status: "none"
      };
      const Gk = await (0, ik.withCurrentPreset)(kk, Ck);
      let Vk = null;
      const Yk = () => Vk ??= Ck.Wm((0, Sk.storedShaderPackFiles)(Gk), (0, Tk.shaderPackTextures)()),
        dk = await (0, wk.f)(Gk, Ck, Yk),
        uk = (0, Sk.storedPackOutcome)(dk, Ck);
      if ("none" === uk.kind || void 0 !== (null === (ek = kk.validation) || void 0 === ek ? void 0 : ek.failedInGame)) return {
        status: "none"
      };
      const Kk = Yk();
      if ("blocked" === uk.kind) return {
        status: "blocked",
        messageKey: uk.messageKey,
        variants: 0 === Kk.errors.length ? Kk.variants : null
      };
      if (Kk.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Kk.errors), {
        status: "none"
      };
      const {
        name: Qk,
        keepCircleShadows: Jk
      } = dk.manifest, Pk = (0, ik.shippedPresetOf)(dk);
      return {
        status: "active",
        pack: {
          name: Qk,
          variants: Kk.variants,
          keepCircleShadows: !0 === Jk,
          ...Pk && {
            preset: Pk,
            presetCopy: dk
          }
        }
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);