export const id = 131;
export const ids = [131, 134, 155, 156];
export const modules = {
  6171: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts.l,
      e: () => ws,
      h: () => Ts.r
    });
    var Ts = fs(6175);
    const ws = [!1, !0].flatMap((ss => ["terrain", "liquid", "model"].map((Qs => ({
      strict: ss,
      program: Qs
    })))))
  },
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
  6175: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => Ks,
      l: () => Ts,
      m: () => As,
      o: () => Hs,
      r: () => ws,
      u: () => Ds,
      v: () => vs,
      x: () => Us,
      y: () => as
    });
    const Ts = 5;

    function ws(ss) {
      return ss === Ts
    }

    function Ds(ss) {
      return [...ss.features]
    }
    const Ks = 262144,
      ls = 256,
      Fs = 256;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return "The pack has no files.";
      const Qs = [];
      for (const [fs, Ts] of Object.entries(ss)) {
        if ("string" !== typeof Ts) return `${fs} isn't text.`;
        Qs.push({
          path: fs,
          source: Ts
        })
      }
      return Qs.sort(((ss, Qs) => Hs(ss.path, Qs.path))),
        function(ss) {
          if (0 === ss.length) return "The pack has no .wgsl files.";
          if (ss.length > ls) return `The pack has more than ${ls} .wgsl files.`;
          const Qs = new Set;
          for (const {
              path: fs
            }
            of ss) {
            const ss = Bs(fs);
            if (null !== ss) return ss;
            if (Qs.has(fs)) return `The pack has two files at ${fs}.`;
            Qs.add(fs)
          }
          return as(ss) > Ks ? `The pack's .wgsl files are over ${Ks/1024} KB in total.` : null
        }(Qs) ?? Qs
    }

    function Us(ss) {
      const Qs = {};
      for (const fs of ss) Qs[fs.path] = fs.source;
      return Qs
    }

    function Hs(ss, Qs) {
      return ss < Qs ? -1 : ss > Qs ? 1 : 0
    }

    function as(ss) {
      const Qs = new TextEncoder;
      let fs = 0;
      for (const {
          source: Ts
        }
        of ss) fs += Qs.encode(Ts).byteLength;
      return fs
    }

    function Bs(ss) {
      if (!ss.toLowerCase().endsWith(".wgsl")) return `${ss} isn't a .wgsl file.`;
      if (ss.length > Fs) return `A file path is over ${Fs} characters.`;
      if (ss.includes("\\") || /[\u0000-\u001f]/.test(ss)) return `${ss} isn't a valid file path.`;
      return ss.split("/").some((ss => "" === ss || "." === ss || ".." === ss)) ? `${ss} isn't a valid file path.` : null
    }
    const Os = /^(.*)\[rot\[([1-4])$/;

    function As(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Ts = new Map;
      Qs.forEach(((ss, Qs) => {
        let {
          numAnimStates: fs,
          animStartIdx: ws
        } = ss;
        for (let Ds = 1; Ds < fs; Ds++) Ts.set(ws + Ds - 1, Qs)
      }));
      const ws = Object.entries(ss),
        Ds = new Map;
      for (const [As, Ms] of ws) {
        const ss = Os.exec(As);
        "1" === ss?.[2] && Ds.set(ss[1], Ms + 1)
      }
      const Ks = ss => {
          const Qs = Os.exec(ss);
          return Qs && Ds.has(Qs[1]) ? {
            root: Qs[1],
            rotation: Number(Qs[2]) - 1
          } : null
        },
        ls = new Set(ws.map((ss => {
          let [Qs] = ss;
          return Ks(Qs)?.root ?? Qs
        }))),
        Fs = (ss, fs) => {
          const Ts = ss.replace(/_?0$/, "");
          return (Qs[fs]?.numAnimStates ?? 0) > 1 && !ls.has(Ts) ? Ts : ss
        },
        vs = new Map;
      for (const [Os, As] of ws) vs.set(As, Fs(Ks(Os)?.root ?? Os, As));
      const Us = ws.reduce(((ss, Qs) => {
          let [, fs] = Qs;
          return Math.max(ss, fs + 1)
        }), 0),
        Hs = Array.from({
          length: Us
        }, ((ss, Qs) => ({
          id: Qs + 1,
          rotation: 0
        }))),
        as = new Map,
        Bs = new Map;
      for (const [Os, As] of ws) {
        const ss = Ks(Os),
          Qs = Ts.get(As);
        if (void 0 !== Qs) {
          const fs = vs.get(Qs);
          Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "frame"
          }), ss && !Bs.has(ss.root) && Bs.set(ss.root, {
            name: ss.root,
            texture: fs,
            kind: "frame"
          });
          continue
        }
        const fs = vs.get(As),
          ws = ss?.root ?? Os;
        if (fs !== ws && Bs.set(ws, {
            name: ws,
            texture: fs,
            kind: "frame"
          }), ss) {
          const Qs = Ds.get(ss.root);
          Hs[As] = {
            id: Qs,
            rotation: ss.rotation
          }, as.set(fs, Qs), Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "rotation"
          })
        } else as.set(fs, As + 1)
      }
      for (const Os of as.keys()) Bs.delete(Os);
      for (const [Os, As] of fs) {
        const ss = as.get(As);
        void 0 === ss || as.has(Os) || (as.set(Os, ss), Bs.delete(Os))
      }
      return {
        named: [...as].sort(((ss, Qs) => {
          let [fs] = ss, [Ts] = Qs;
          return fs < Ts ? -1 : fs > Ts ? 1 : 0
        })).map((ss => {
          let [Qs, fs] = ss;
          return {
            name: Qs,
            id: fs
          }
        })),
        aliases: [...Bs.values()],
        layers: Hs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);