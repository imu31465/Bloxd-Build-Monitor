export const id = 203;
export const ids = [203];
export const modules = {
  43802: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ek,
      installListedShaderPack: () => Ck
    });
    var rk = jk(7891),
      Yk = jk(5760),
      Qk = jk(1543),
      wk = jk(10111),
      Tk = jk(5754),
      ck = jk(5746),
      yk = jk(5802),
      Uk = jk(10144),
      Ak = jk(10133);
    async function Ck(kk) {
      const Rk = await (0, wk.loadPageShaderPackCompiler)();
      if (null === Rk) return {
        kind: "failed",
        reason: "compiler"
      };
      const jk = await Ek(kk, Rk);
      return "failed" === jk.kind ? jk : await (0, Uk.saveShaderPack)(jk.stored, Rk) ? ((0, ck.e)(), (0, yk.noteShaderPackPresetV2Changed)(), jk) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ek(kk, Rk) {
      const jk = await async function(kk) {
        let {
          packId: Rk,
          sourceHash: jk
        } = kk;
        try {
          const kk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${(0,rk.X)(Rk,jk)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!kk.ok) return console.error(`Failed to download shader pack ${Rk} (${kk.status})`), null;
          const Yk = await kk.json();
          return "object" !== typeof Yk || null === Yk ? (console.error(`Shader pack ${Rk}'s source isn't an object`), null) : Yk
        } catch (Yk) {
          return console.error(`Failed to download shader pack ${Rk}`, Yk), null
        }
      }(kk);
      if (null === jk) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: wk,
        keepCircleShadows: ck
      } = jk;
      if (!(0, Tk.l)(wk)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const yk = (0, Yk.w)(jk.files);
      if ("string" === typeof yk) return console.error(`A listed shader pack breaks the pack rules: ${yk}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ck = await (0, Ak.j)(Rk, yk);
      if (!1 === (null === Ck || void 0 === Ck ? void 0 : Ck.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ek = {
        manifest: (0, rk.q)(kk, {
          apiVersion: wk,
          keepCircleShadows: ck
        }),
        files: yk
      };
      return {
        kind: "loaded",
        stored: (0, Uk.toStoredShaderPack)(Ek, Ck, {
          packId: kk.packId,
          sourceHash: kk.sourceHash
        })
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);