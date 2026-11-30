export const id = 149;
export const ids = [149, 155, 156];
export const modules = {
  42890: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Hs,
      installListedShaderPack: () => Us
    });
    var Ts = fs(7725),
      ws = fs(6175),
      Ds = fs(1272),
      Ks = fs(7778),
      ls = fs(6171),
      Fs = fs(7818),
      vs = fs(7815);
    async function Us(ss) {
      const Qs = await (0, Ks.loadPageShaderPackCompiler)();
      if (null === Qs) return {
        kind: "failed",
        reason: "compiler"
      };
      const fs = await Hs(ss, Qs);
      return "failed" === fs.kind ? fs : await (0, Fs.saveShaderPack)(fs.stored, Qs) ? ((0, Fs.markShaderPackChangePending)(), fs) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Hs(ss, Qs) {
      const fs = await async function(ss) {
        let {
          packId: Qs,
          sourceHash: fs
        } = ss;
        try {
          const ss = await fetch(`${Ds.clientSideServerUrls.s3Url}/${(0,Ts.L)(Qs,fs)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${Qs} (${ss.status})`), null;
          const ws = await ss.json();
          return "object" !== typeof ws || null === ws ? (console.error(`Shader pack ${Qs}'s source isn't an object`), null) : ws
        } catch (ws) {
          return console.error(`Failed to download shader pack ${Qs}`, ws), null
        }
      }(ss);
      if (null === fs) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, ls.h)(fs.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Ks = (0, ws.v)(fs.files);
      if ("string" === typeof Ks) return console.error(`A listed shader pack breaks the pack rules: ${Ks}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Us = await (0, vs.e)(Qs, Ks);
      if (!1 === (null === Us || void 0 === Us ? void 0 : Us.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Hs = {
        manifest: {
          apiVersion: fs.apiVersion,
          name: ss.name,
          author: ss.ownerName,
          description: ss.description || null,
          keepCircleShadows: !0 === fs.keepCircleShadows
        },
        files: Ks
      };
      return {
        kind: "loaded",
        stored: (0, Fs.toStoredShaderPack)(Hs, Us, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  },
  54094: (ss, Qs, fs) => {
    fs.d(Qs, {
      followListingUpdates: () => as
    });
    var Ts = fs(202),
      ws = fs(20),
      Ds = fs(1653),
      Ks = fs(1192),
      ls = fs(7778),
      Fs = fs(6171),
      vs = fs(42890),
      Us = fs(7818);
    const Hs = ["apiVersion", "invalid", "errors"];
    async function as(ss, Qs) {
      const fs = await Ks.userContextManager.getCurrentUserContext(),
        as = await Ds.c.getShaderPackVersions(fs, [Qs.packId]),
        Bs = function(ss, Qs, fs) {
          var Ts;
          if (void 0 === fs || "unlisted" === fs.status) return {
            kind: "none"
          };
          if ("banned" === fs.status) return {
            kind: "remove"
          };
          if (!(0, Fs.h)(fs.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: ws,
            name: Ds,
            ownerName: Ks,
            description: ls
          } = fs;
          return ws !== Qs.sourceHash && ws !== Qs.rejectedSourceHash ? {
            kind: "update",
            sourceHash: ws,
            name: Ds,
            ownerName: Ks,
            description: ls
          } : Ds !== ss.manifest.name || Ks !== ss.manifest.author || (ls || null) !== (null !== (Ts = ss.manifest.description) && void 0 !== Ts ? Ts : null) ? {
            kind: "rename",
            name: Ds,
            ownerName: Ks,
            description: ls
          } : {
            kind: "none"
          }
        }(ss, Qs, (0, Ts.b)(as, Qs.packId));
      if ("update" === Bs.kind && "landingPage" !== ws.d.get("gameState")) return !1;
      const Os = "update" === Bs.kind || "rename" === Bs.kind,
        As = Os ? await (0, ls.loadPageShaderPackCompiler)() : null;
      if (Os && null === As) return console.warn(`Didn't follow shader pack ${Qs.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Ms = await async function(ss, Qs, fs, Ts) {
        switch (fs.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ss, manifest: {
                ...ss.manifest,
                name: fs.name,
                author: fs.ownerName,
                description: fs.description || null
              }
            };
          case "update": {
            if (null === Ts) return;
            const {
              sourceHash: ws,
              name: Ds,
              ownerName: Ks,
              description: ls
            } = fs, Fs = await (0, vs.d)({
              packId: Qs.packId,
              sourceHash: ws,
              name: Ds,
              ownerName: Ks,
              description: ls
            }, Ts);
            if ("loaded" === Fs.kind && null !== Fs.stored.validation) return Fs.stored;
            const Us = "failed" === Fs.kind ? Fs.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Qs.packId}: ${Us}`), "failed" === Fs.kind && Hs.includes(Fs.reason) ? {
              ...ss,
              listing: {
                ...Qs,
                rejectedSourceHash: ws
              }
            } : void 0
          }
        }
      }(ss, Qs, Bs, As);
      return void 0 === Ms || (await (0, Us.replaceShaderPack)(ss, Ms, As) ? (null !== Ms && Ms.files === ss.files || (0, Us.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
    }
  },
  7818: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      forgetShaderPackActiveHint: () => ds,
      isOtherApiVersion: () => ks,
      isShaderPackActive: () => Ns,
      isShaderPackChangePending: () => Cs,
      markShaderPackChangePending: () => Gs,
      pageShaderPackValidationVersion: () => hs,
      reconcileStoredShaderPackHint: () => Ls,
      removeShaderPack: () => ns,
      replaceShaderPack: () => Ms,
      saveShaderPack: () => As,
      shaderPackNeedsCheck: () => Zs,
      storedPackOutcome: () => cs,
      storedShaderPackFiles: () => as,
      toStoredShaderPack: () => Hs
    });
    var Ts = fs(6175),
      ws = fs(6171),
      Ds = fs(34),
      Ks = fs(4952),
      ls = fs(7827),
      Fs = fs(7797);
    const vs = "shaderPackChangePending";
    let Us = null;

    function Hs(ss, Qs, fs) {
      return {
        manifest: ss.manifest,
        files: (0, Ts.x)(ss.files),
        validation: Qs,
        ...fs && {
          listing: fs
        }
      }
    }

    function as(ss) {
      return Object.keys(ss.files).map((Qs => ({
        path: Qs,
        source: ss.files[Qs]
      })))
    }
    let Bs = Promise.resolve();

    function Os(ss) {
      const Qs = Bs.then(ss);
      return Bs = Qs.catch((() => {})), Qs
    }

    function As(ss, Qs) {
      return Os((() => ys(ss, Qs)))
    }

    function Ms(ss, Qs, fs) {
      return Os((async () => JSON.stringify(await (0, ls.e)()) === JSON.stringify(ss) && (null === Qs ? (await es(), !0) : ys(Qs, fs))))
    }
    async function ys(ss, Qs) {
      const fs = await Ds.g.setItem(ls.d, ss);
      return fs && ts(ss, Qs), fs
    }
    async function es() {
      await Ds.g.removeItem(ls.d), Ds.k.removeItem(Ks.d)
    }

    function ns() {
      return Os(es)
    }

    function Ns(ss, Qs) {
      return "active" === cs(ss, Qs).kind
    }

    function cs(ss, Qs) {
      var fs;
      return null === ss ? {
        kind: "none",
        reason: "nothingStored"
      } : ks(ss) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.ok) || ss.validation.fromRecheck ? null === Qs ? {
        kind: "none",
        reason: "noCompiler"
      } : Zs(ss, Qs) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : ss.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Gs() {
      Ds.o.setItem(vs, performance.timeOrigin)
    }

    function Cs() {
      return Ds.o.getItem(vs) === performance.timeOrigin
    }

    function ks(ss) {
      return !(0, ws.h)(ss.manifest.apiVersion)
    }

    function hs(ss) {
      return Us ??= ss.Km((0, Fs.shaderPackTextures)()), Us
    }

    function Zs(ss, Qs) {
      var fs;
      return (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.headerVersion) !== hs(Qs)
    }

    function Ls(ss) {
      return Os((async () => {
        ts(await (0, ls.e)(!0), ss)
      }))
    }

    function ds() {
      return Os((async () => {
        Ds.k.removeItem(Ks.d)
      }))
    }

    function ts(ss, Qs) {
      Ns(ss, Qs) ? Ds.k.setItem(Ks.d, !0) : Ds.k.removeItem(Ks.d)
    }
  },
  7797: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadShaderPackTextures: () => Ks,
      shaderPackTextures: () => ls
    });
    var Ts = fs(6175);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= Promise.all([fs.e(86), fs.e(215)]).then((() => fs(42886))).then((ss => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Qs,
          textureNameToIndex: fs,
          textureAnimationData: Ds
        } = ss;
        return ws ??= (0, Ts.m)(fs, Ds, Qs), ws
      })), Ds
    }

    function ls() {
      if (null === ws) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return ws
    }
  },
  7815: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs,
      e: () => ls
    });
    var Ts = fs(7818),
      ws = fs(7797),
      Ds = fs(115);
    const Ks = 100;
    async function ls(ss, Qs) {
      var fs;
      let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (fs = navigator.gpu) && void 0 !== fs ? fs : null;
      const Ks = ss.ffs(Qs, (0, ws.shaderPackTextures)());
      if (Ks.errors.length > 0) return vs(ss, Ks.errors, Ks.offInStrict);
      const ls = await async function(ss) {
        if (!ss) return null;
        try {
          const Qs = await (0, Ds.w)(ss);
          return Qs ? await Qs.requestDevice() : null
        } catch (Qs) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Qs), null
        }
      }(Ts);
      if (!ls) return null;
      let Fs = !1;
      ls.lost.then((() => {
        Fs = !0
      }));
      try {
        const Qs = await Promise.all(Ks.validationModules.map((Qs => async function(ss, Qs, fs) {
          Qs.pushErrorScope("validation");
          const Ts = Qs.createShaderModule({
              code: fs.code
            }),
            ws = Qs.popErrorScope(),
            {
              messages: Ds
            } = await Ts.getCompilationInfo(),
            Ks = Ds.filter((ss => "error" === ss.type)).map((Qs => ss.mapValidationMessage(fs, Qs))),
            ls = await ws;
          ls && 0 === Ks.length && Ks.push({
            file: null,
            line: 0,
            message: ls.message,
            variants: [fs.key]
          });
          return Ks
        }(ss, ls, Qs))));
        return Fs ? null : vs(ss, ss.Sws(Qs.flat()), Ks.offInStrict)
      } catch (Us) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Us), null
      } finally {
        ls.destroy()
      }
    }
    async function Fs(ss, Qs) {
      var fs;
      if (!(0, Ts.shaderPackNeedsCheck)(ss, Qs) || (0, Ts.isOtherApiVersion)(ss)) return ss;
      const ws = await ls(Qs, (0, Ts.storedShaderPackFiles)(ss));
      if (!ws) return ss;
      const Ds = !1 === (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.ok) && !ss.validation.fromRecheck,
        Ks = {
          ...ss,
          validation: Ds ? ws : {
            ...ws,
            fromRecheck: !0
          }
        };
      return await (0, Ts.replaceShaderPack)(ss, Ks, Qs) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ks
    }

    function vs(ss, Qs, fs) {
      return {
        headerVersion: (0, Ts.pageShaderPackValidationVersion)(ss),
        ok: 0 === Qs.length,
        errors: Qs.slice(0, Ks),
        moreErrors: Math.max(0, Qs.length - Ks),
        offInStrict: fs
      }
    }
  },
  7725: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Ks,
      C: () => Ts,
      G: () => as,
      H: () => Us,
      L: () => Ns,
      P: () => Hs,
      R: () => vs,
      b: () => Os,
      f: () => Ms,
      i: () => As,
      l: () => Bs,
      n: () => ns,
      o: () => Gs,
      p: () => Fs,
      q: () => ws,
      s: () => cs,
      v: () => Ds,
      w: () => ls
    });
    const Ts = ["forest", "desert", "water", "night", "cave"];
    const ws = {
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
      Ds = ["popular", "updated", "newest"],
      Ks = 3,
      ls = 32,
      Fs = 300;

    function vs(ss, Qs) {
      return ss.slice(0, Qs).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Us = 64,
      Hs = 512,
      as = 18e5;

    function Bs(ss) {
      const Qs = ss,
        fs = null === Qs || void 0 === Qs ? void 0 : Qs.files;
      return "number" === typeof(null === Qs || void 0 === Qs ? void 0 : Qs.apiVersion) && "string" === typeof Qs.name && (null === Qs.author || "string" === typeof Qs.author) && (void 0 === Qs.keepCircleShadows || "boolean" === typeof Qs.keepCircleShadows) && "object" === typeof fs && null !== fs && Object.values(fs).every((ss => "string" === typeof ss))
    }
    const Os = "Bloxdhub",
      As = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ys = "Screenshot generation failed.",
      es = "Its screenshots couldn't be generated:";

    function ns(ss) {
      var Qs;
      return ss === ys || null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.startsWith(es)) && void 0 !== Qs && Qs
    }

    function Ns(ss, Qs) {
      return `shaderPacks/${ss}/${Qs}.json`
    }

    function cs(ss, Qs, fs, Ts) {
      return null === Qs.renderId ? Gs(ss, Qs.baselineVersion, fs, Ts) : `${ss}/${function(ss,Qs,fs,Ts){return`shaderPacks/${ss}/${Qs}/${fs}-${Ts}.webp`}(Qs.packId,Qs.renderId,fs,Ts)}`
    }

    function Gs(ss, Qs, fs, Ts) {
      return `${ss}/${function(ss,Qs,fs){return`shaderPacks/baseline/${ss}/${Qs}-${fs}.webp`}(Qs,fs,Ts)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);