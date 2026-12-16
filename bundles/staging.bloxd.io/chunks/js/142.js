export const id = 142;
export const ids = [142, 193];
export const modules = {
  43609: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      installListedShaderPack: () => tw
    });
    var Fw = Uw(7877),
      Dw = Uw(5739),
      uw = Uw(1538),
      jw = Uw(9641),
      pw = Uw(5732),
      ow = Uw(5724),
      Lw = Uw(9664),
      Kw = Uw(9657);
    async function tw(ww) {
      const Pw = await (0, jw.loadPageShaderPackCompiler)();
      if (null === Pw) return {
        kind: "failed",
        reason: "compiler"
      };
      const Uw = await ew(ww, Pw);
      return "failed" === Uw.kind ? Uw : await (0, Lw.saveShaderPack)(Uw.stored, Pw) ? ((0, ow.h)(), Uw) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ew(ww, Pw) {
      const Uw = await async function(ww) {
        let {
          packId: Pw,
          sourceHash: Uw
        } = ww;
        try {
          const ww = await fetch(`${uw.clientSideServerUrls.s3Url}/${(0,Fw.N)(Pw,Uw)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ww.ok) return console.error(`Failed to download shader pack ${Pw} (${ww.status})`), null;
          const Dw = await ww.json();
          return "object" !== typeof Dw || null === Dw ? (console.error(`Shader pack ${Pw}'s source isn't an object`), null) : Dw
        } catch (Dw) {
          return console.error(`Failed to download shader pack ${Pw}`, Dw), null
        }
      }(ww);
      if (null === Uw) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: jw,
        keepCircleShadows: ow
      } = Uw;
      if (!(0, pw.i)(jw)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const tw = (0, Dw.q)(Uw.files);
      if ("string" === typeof tw) return console.error(`A listed shader pack breaks the pack rules: ${tw}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ew = await (0, Kw.k)(Pw, tw);
      if (!1 === (null === ew || void 0 === ew ? void 0 : ew.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Qw = {
        manifest: (0, Fw.s)(ww, {
          apiVersion: jw,
          keepCircleShadows: ow
        }),
        files: tw
      };
      return {
        kind: "loaded",
        stored: (0, Lw.toStoredShaderPack)(Qw, ew, {
          packId: ww.packId,
          sourceHash: ww.sourceHash
        })
      }
    }
  },
  55343: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      followListingUpdates: () => hw
    });
    var Fw = Uw(166),
      Dw = Uw(18),
      uw = Uw(1998),
      jw = Uw(1462),
      pw = Uw(9641),
      ow = Uw(5732),
      Lw = Uw(5724),
      Kw = Uw(43609),
      tw = Uw(9664),
      ew = Uw(5749);
    const Qw = ["apiVersion", "invalid", "errors"];
    async function hw(ww, Pw) {
      const Uw = await jw.userContextManager.getCurrentUserContext(),
        hw = await uw.e.getShaderPackVersions(Uw, [Pw.packId]),
        Ew = function(ww, Pw, Uw) {
          var Fw;
          if (void 0 === Uw || "unlisted" === Uw.status) return {
            kind: "none"
          };
          if ("banned" === Uw.status) return {
            kind: "remove"
          };
          if (!(0, ow.i)(Uw.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Dw,
            name: uw,
            ownerName: jw,
            description: pw
          } = Uw;
          return Dw !== Pw.sourceHash && Dw !== Pw.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Dw,
            name: uw,
            ownerName: jw,
            description: pw
          } : uw !== ww.manifest.name || jw !== ww.manifest.author || (pw || null) !== (null !== (Fw = ww.manifest.description) && void 0 !== Fw ? Fw : null) ? {
            kind: "rename",
            name: uw,
            ownerName: jw,
            description: pw
          } : {
            kind: "none"
          }
        }(ww, Pw, (0, Fw.e)(hw, Pw.packId));
      if ("update" === Ew.kind && "landingPage" !== Dw.d.get("gameState")) return !1;
      const Zw = "update" === Ew.kind || "rename" === Ew.kind,
        gw = Zw ? await (0, pw.loadPageShaderPackCompiler)() : null;
      if (Zw && null === gw) return console.warn(`Didn't follow shader pack ${Pw.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Ww = await async function(ww, Pw, Uw, Fw) {
        switch (Uw.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ww, manifest: {
                ...ww.manifest,
                name: Uw.name,
                author: Uw.ownerName,
                description: Uw.description || null
              }
            };
          case "update": {
            if (null === Fw) return;
            const {
              sourceHash: Dw,
              name: uw,
              ownerName: jw,
              description: pw
            } = Uw, ow = await (0, Kw.c)({
              packId: Pw.packId,
              sourceHash: Dw,
              name: uw,
              ownerName: jw,
              description: pw
            }, Fw);
            if ("loaded" === ow.kind && null !== ow.stored.validation) return ow.stored;
            const Lw = "failed" === ow.kind ? ow.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Pw.packId}: ${Lw}`), "failed" === ow.kind && Qw.includes(ow.reason) ? {
              ...ww,
              listing: {
                ...Pw,
                rejectedSourceHash: Dw
              }
            } : void 0
          }
        }
      }(ww, Pw, Ew, gw);
      return void 0 === Ww || (await (0, tw.replaceShaderPack)(ww, Ww, gw) ? (null !== Ww && Ww.files === ww.files || (0, Lw.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, ew.g)()) === JSON.stringify(ww)))
    }
  },
  9657: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      i: () => Qw,
      k: () => tw
    });
    var Fw = Uw(5696),
      Dw = Uw(9659),
      uw = Uw(9664),
      jw = Uw(5770),
      pw = Uw(836);
    const ow = 100,
      Lw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.warnings) && void 0 !== Pw ? Pw : [],
        Fw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Lw.some((Pw => ww.message.includes(Pw))) && Uw.some((Pw => Pw.file === ww.file && Pw.line === ww.line))));
      return Fw ? {
        forWarnings: Fw,
        errors: Uw,
        warnings: []
      } : {
        forWarnings: Fw,
        errors: ww.errors,
        warnings: Uw
      }
    }

    function tw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pw.A)();
      return ew(ww, ww.fC(Pw, (0, jw.shaderPackTextures)()), Uw, Fw)
    }
    async function ew(ww, Pw, Uw, Dw) {
      if (Pw.errors.length > 0) return hw(ww, Pw.errors, Pw);
      const uw = await
      function(ww) {
        return (0, pw.c)(ww, "validate the shader pack")
      }(Dw);
      if (!uw) return null;
      if (void 0 !== Uw && (0, Fw.n)(Uw)) return hw(ww, [], Pw);
      const jw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (Pw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pw), null
        }
      }(uw);
      if (!jw) return null;
      let ow = !1;
      jw.lost.then((() => {
        ow = !0
      }));
      try {
        const Uw = await Promise.all(Pw.validationModules.map((Pw => async function(ww, Pw, Uw) {
          Pw.pushErrorScope("validation");
          const Fw = Pw.createShaderModule({
              code: Uw.code
            }),
            Dw = Pw.popErrorScope(),
            {
              messages: uw
            } = await Fw.getCompilationInfo(),
            jw = uw.filter((ww => "error" === ww.type)).map((Pw => ww.mapValidationMessage(Uw, Pw))),
            pw = await Dw;
          pw && 0 === jw.length && jw.push({
            file: null,
            line: 0,
            message: pw.message,
            variants: [Uw.key]
          });
          return jw
        }(ww, jw, Pw))));
        return ow ? null : hw(ww, ww.zC(Uw.flat()), Pw)
      } catch (Lw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lw), null
      } finally {
        jw.destroy()
      }
    }
    async function Qw(ww, Pw) {
      var Uw, Fw;
      let ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pw.fC((0, uw.storedShaderPackFiles)(ww), (0, jw.shaderPackTextures)());
      if (!(0, uw.shaderPackNeedsCheck)(ww, Pw) || (0, uw.isOtherApiVersion)(ww) || null !== (Uw = ww.validation) && void 0 !== Uw && Uw.failedInGame) return ww;
      const Lw = await ew(Pw, ow(), (0, Dw.shippedPresetOf)(ww), (0, pw.A)());
      if (!Lw) return ww;
      const Kw = !1 === (null === (Fw = ww.validation) || void 0 === Fw ? void 0 : Fw.ok) && !ww.validation.fromRecheck,
        tw = {
          ...ww,
          validation: Kw ? Lw : {
            ...Lw,
            fromRecheck: !0
          }
        };
      return await (0, uw.replaceShaderPack)(ww, tw, Pw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), tw
    }

    function hw(ww, Pw, Uw) {
      return {
        headerVersion: (0, uw.pageShaderPackValidationVersion)(ww),
        ok: 0 === Pw.length,
        errors: Pw.slice(0, ow),
        moreErrors: Math.max(0, Pw.length - ow),
        offInStrict: Uw.offInStrict,
        warnings: Uw.warnings
      }
    }
  },
  7877: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => uw,
      E: () => pw,
      F: () => jw,
      G: () => Fw,
      H: () => ew,
      J: () => Kw,
      N: () => aw,
      O: () => tw,
      Q: () => Lw,
      e: () => Ew,
      i: () => gw,
      k: () => Zw,
      o: () => Qw,
      r: () => sw,
      s: () => hw,
      t: () => lw,
      u: () => ow,
      y: () => Dw,
      z: () => Aw
    });
    const Fw = ["forest", "desert", "water", "night", "cave"];
    const Dw = {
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
      uw = ["popular", "updated", "newest"],
      jw = 3,
      pw = 32,
      ow = 300;

    function Lw(ww, Pw) {
      return ww.slice(0, Pw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Kw = 64,
      tw = 512,
      ew = 18e5;

    function Qw(ww) {
      const Pw = ww,
        Uw = null === Pw || void 0 === Pw ? void 0 : Pw.files;
      return "number" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.apiVersion) && "string" === typeof Pw.name && (null === Pw.author || "string" === typeof Pw.author) && (void 0 === Pw.keepCircleShadows || "boolean" === typeof Pw.keepCircleShadows) && "object" === typeof Uw && null !== Uw && Object.values(Uw).every((ww => "string" === typeof ww))
    }

    function hw(ww, Pw) {
      return {
        apiVersion: Pw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === Pw.keepCircleShadows
      }
    }
    const Ew = "Bloxdhub",
      Zw = "https://bloxdhub.com/shaders";

    function gw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const Ww = "Screenshot generation failed.",
      nw = "Its screenshots couldn't be generated:";

    function sw(ww) {
      var Pw;
      return ww === Ww || null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.startsWith(nw)) && void 0 !== Pw && Pw
    }

    function aw(ww, Pw) {
      return `shaderPacks/${ww}/${Pw}.json`
    }

    function Aw(ww, Pw, Uw, Fw) {
      return null === Pw.renderId ? lw(ww, Pw.baselineVersion, Uw, Fw) : `${ww}/${function(ww,Pw,Uw,Fw){return`shaderPacks/${ww}/${Pw}/${Uw}-${Fw}.webp`}(Pw.packId,Pw.renderId,Uw,Fw)}`
    }

    function lw(ww, Pw, Uw, Fw) {
      return `${ww}/${function(ww,Pw,Uw){return`shaderPacks/baseline/${ww}/${Pw}-${Uw}.webp`}(Pw,Uw,Fw)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);