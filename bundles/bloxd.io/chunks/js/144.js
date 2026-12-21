export const id = 144;
export const ids = [144, 203];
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
  55246: (kk, Rk, jk) => {
    jk.d(Rk, {
      followListingUpdates: () => Gk
    });
    var rk = jk(163),
      Yk = jk(21),
      Qk = jk(2015),
      wk = jk(1463),
      Tk = jk(10111),
      ck = jk(5754),
      yk = jk(5746),
      Uk = jk(43802),
      Ak = jk(10144),
      Ck = jk(5775);
    const Ek = ["apiVersion", "invalid", "errors"];
    async function Gk(kk, Rk) {
      const jk = await wk.userContextManager.getCurrentUserContext(),
        Gk = await Qk.d.getShaderPackVersions(jk, [Rk.packId]),
        Lk = function(kk, Rk, jk) {
          var rk;
          if (void 0 === jk || "unlisted" === jk.status) return {
            kind: "none"
          };
          if ("banned" === jk.status) return {
            kind: "remove"
          };
          if (!(0, ck.l)(jk.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Yk,
            name: Qk,
            ownerName: wk,
            description: Tk
          } = jk;
          return Yk !== Rk.sourceHash && Yk !== Rk.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Yk,
            name: Qk,
            ownerName: wk,
            description: Tk
          } : Qk !== kk.manifest.name || wk !== kk.manifest.author || (Tk || null) !== (null !== (rk = kk.manifest.description) && void 0 !== rk ? rk : null) ? {
            kind: "rename",
            name: Qk,
            ownerName: wk,
            description: Tk
          } : {
            kind: "none"
          }
        }(kk, Rk, (0, rk.b)(Gk, Rk.packId));
      if ("update" === Lk.kind && "landingPage" !== Yk.c.get("gameState")) return !1;
      const Dk = "update" === Lk.kind || "rename" === Lk.kind,
        bk = Dk ? await (0, Tk.loadPageShaderPackCompiler)() : null;
      if (Dk && null === bk) return console.warn(`Didn't follow shader pack ${Rk.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Bk = await async function(kk, Rk, jk, rk) {
        switch (jk.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...kk, manifest: {
                ...kk.manifest,
                name: jk.name,
                author: jk.ownerName,
                description: jk.description || null
              }
            };
          case "update": {
            if (null === rk) return;
            const {
              sourceHash: Yk,
              name: Qk,
              ownerName: wk,
              description: Tk
            } = jk, ck = await (0, Uk.b)({
              packId: Rk.packId,
              sourceHash: Yk,
              name: Qk,
              ownerName: wk,
              description: Tk
            }, rk);
            if ("loaded" === ck.kind && null !== ck.stored.validation) return ck.stored;
            const yk = "failed" === ck.kind ? ck.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Rk.packId}: ${yk}`), "failed" === ck.kind && Ek.includes(ck.reason) ? {
              ...kk,
              listing: {
                ...Rk,
                rejectedSourceHash: Yk
              }
            } : void 0
          }
        }
      }(kk, Rk, Lk, bk);
      return void 0 === Bk || (await (0, Ak.replaceShaderPack)(kk, Bk, bk) ? (null !== Bk && Bk.files === kk.files || (0, yk.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Ck.h)()) === JSON.stringify(kk)))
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