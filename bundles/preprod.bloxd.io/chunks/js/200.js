export const id = 200;
export const ids = [200];
export const modules = {
  44573: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Kk,
      installListedShaderPack: () => uk
    });
    var Xk = Ck(11114),
      Sk = Ck(8863),
      Tk = Ck(1522),
      wk = Ck(11167),
      ik = Ck(8856),
      Gk = Ck(6455),
      Vk = Ck(6468),
      Yk = Ck(11200),
      dk = Ck(11187);
    async function uk(kk) {
      const ek = await (0, wk.loadPageShaderPackCompiler)();
      if (null === ek) return {
        kind: "failed",
        reason: "compiler"
      };
      const Ck = await Kk(kk, ek);
      return "failed" === Ck.kind ? Ck : await (0, Yk.saveShaderPack)(Ck.stored, ek) ? ((0, Gk.h)(), (0, Vk.noteShaderPackPresetV2Changed)(), Ck) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Kk(kk, ek) {
      const Ck = await async function(kk) {
        let {
          packId: ek,
          sourceHash: Ck
        } = kk;
        try {
          const kk = await fetch(`${Tk.clientSideServerUrls.s3Url}/${(0,Xk.Z)(ek,Ck)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!kk.ok) return console.error(`Failed to download shader pack ${ek} (${kk.status})`), null;
          const Sk = await kk.json();
          return "object" !== typeof Sk || null === Sk ? (console.error(`Shader pack ${ek}'s source isn't an object`), null) : Sk
        } catch (Sk) {
          return console.error(`Failed to download shader pack ${ek}`, Sk), null
        }
      }(kk);
      if (null === Ck) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: wk,
        keepCircleShadows: Gk
      } = Ck;
      if (!(0, ik.e)(wk)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Vk = (0, Sk.w)(Ck.files);
      if ("string" === typeof Vk) return console.error(`A listed shader pack breaks the pack rules: ${Vk}`), {
        kind: "failed",
        reason: "invalid"
      };
      const uk = await (0, dk.j)(ek, Vk);
      if (!1 === (null === uk || void 0 === uk ? void 0 : uk.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Kk = {
        manifest: (0, Xk.u)(kk, {
          apiVersion: wk,
          keepCircleShadows: Gk
        }),
        files: Vk
      };
      return {
        kind: "loaded",
        stored: (0, Yk.toStoredShaderPack)(Kk, uk, {
          packId: kk.packId,
          sourceHash: kk.sourceHash
        })
      }
    }
  },
  55311: (kk, ek, Ck) => {
    Ck.d(ek, {
      followListingUpdates: () => Qk
    });
    var Xk = Ck(145),
      Sk = Ck(21),
      Tk = Ck(2058),
      wk = Ck(1420),
      ik = Ck(11167),
      Gk = Ck(8856),
      Vk = Ck(6455),
      Yk = Ck(44573),
      dk = Ck(11200),
      uk = Ck(11207);
    const Kk = ["apiVersion", "invalid", "errors"];
    async function Qk(kk, ek) {
      const Ck = await wk.userContextManager.getCurrentUserContext(),
        Qk = await Tk.c.getShaderPackVersions(Ck, [ek.packId]),
        Jk = function(kk, ek, Ck) {
          var Xk;
          if (void 0 === Ck || "unlisted" === Ck.status) return {
            kind: "none"
          };
          if ("banned" === Ck.status) return {
            kind: "remove"
          };
          if (!(0, Gk.e)(Ck.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Sk,
            name: Tk,
            ownerName: wk,
            description: ik
          } = Ck;
          return Sk !== ek.sourceHash && Sk !== ek.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Sk,
            name: Tk,
            ownerName: wk,
            description: ik
          } : Tk !== kk.manifest.name || wk !== kk.manifest.author || (ik || null) !== (null !== (Xk = kk.manifest.description) && void 0 !== Xk ? Xk : null) ? {
            kind: "rename",
            name: Tk,
            ownerName: wk,
            description: ik
          } : {
            kind: "none"
          }
        }(kk, ek, (0, Xk.e)(Qk, ek.packId));
      if ("update" === Jk.kind && "landingPage" !== Sk.b.get("gameState")) return !1;
      const Pk = "update" === Jk.kind || "rename" === Jk.kind,
        xk = Pk ? await (0, ik.loadPageShaderPackCompiler)() : null;
      if (Pk && null === xk) return console.warn(`Didn't follow shader pack ${ek.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const ck = await async function(kk, ek, Ck, Xk) {
        switch (Ck.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...kk, manifest: {
                ...kk.manifest,
                name: Ck.name,
                author: Ck.ownerName,
                description: Ck.description || null
              }
            };
          case "update": {
            if (null === Xk) return;
            const {
              sourceHash: Sk,
              name: Tk,
              ownerName: wk,
              description: ik
            } = Ck, Gk = await (0, Yk.b)({
              packId: ek.packId,
              sourceHash: Sk,
              name: Tk,
              ownerName: wk,
              description: ik
            }, Xk);
            if ("loaded" === Gk.kind && null !== Gk.stored.validation) return Gk.stored;
            const Vk = "failed" === Gk.kind ? Gk.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${ek.packId}: ${Vk}`), "failed" === Gk.kind && Kk.includes(Gk.reason) ? {
              ...kk,
              listing: {
                ...ek,
                rejectedSourceHash: Sk
              }
            } : void 0
          }
        }
      }(kk, ek, Jk, xk);
      return void 0 === ck || (await (0, dk.replaceShaderPack)(kk, ck, xk) ? (null !== ck && ck.files === kk.files || (0, Vk.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, uk.e)()) === JSON.stringify(kk)))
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