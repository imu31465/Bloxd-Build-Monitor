export const id = 164;
export const ids = [164, 167, 206];
export const modules = {
  8856: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk.k,
      c: () => Sk,
      e: () => Xk.p
    });
    var Xk = Ck(8863);
    const Sk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((ek => ({
      strict: kk,
      program: ek
    })))))
  },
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
  11176: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      shaderPackTextures: () => ik
    });
    var Xk = Ck(8863);
    let Sk = null,
      Tk = null;

    function wk() {
      return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ek,
          textureNameToIndex: Ck,
          textureAnimationData: Tk
        } = kk;
        return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
      })), Tk
    }

    function ik() {
      if (null === Sk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Sk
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
  8863: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => uk,
      d: () => ik,
      h: () => wk,
      k: () => Xk,
      m: () => Jk,
      o: () => dk,
      p: () => Sk,
      t: () => Tk,
      w: () => Vk,
      z: () => Yk
    });
    const Xk = 5;

    function Sk(kk) {
      return kk === Xk
    }

    function Tk(kk) {
      return [...kk.features]
    }
    const wk = 262144,
      ik = 256,
      Gk = 256;

    function Vk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const ek = [];
      for (const [Ck, Xk] of Object.entries(kk)) {
        if ("string" !== typeof Xk) return `${Ck} isn't text.`;
        ek.push({
          path: Ck,
          source: Xk
        })
      }
      return ek.sort(((kk, ek) => dk(kk.path, ek.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
          const ek = new Set;
          for (const {
              path: Ck
            }
            of kk) {
            const kk = Kk(Ck);
            if (null !== kk) return kk;
            if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
            ek.add(Ck)
          }
          return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
        }(ek) ?? ek
    }

    function Yk(kk) {
      const ek = {};
      for (const Ck of kk) ek[Ck.path] = Ck.source;
      return ek
    }

    function dk(kk, ek) {
      return kk < ek ? -1 : kk > ek ? 1 : 0
    }

    function uk(kk) {
      const ek = new TextEncoder;
      let Ck = 0;
      for (const {
          source: Xk
        }
        of kk) Ck += ek.encode(Xk).byteLength;
      return Ck
    }

    function Kk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const Qk = /^(.*)\[rot\[([1-4])$/;

    function Jk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Xk = new Map;
      ek.forEach(((kk, ek) => {
        let {
          numAnimStates: Ck,
          animStartIdx: Sk
        } = kk;
        for (let Tk = 1; Tk < Ck; Tk++) Xk.set(Sk + Tk - 1, ek)
      }));
      const Sk = Object.entries(kk),
        Tk = new Map;
      for (const [Jk, Pk] of Sk) {
        const kk = Qk.exec(Jk);
        "1" === kk?.[2] && Tk.set(kk[1], Pk + 1)
      }
      const wk = kk => {
          const ek = Qk.exec(kk);
          return ek && Tk.has(ek[1]) ? {
            root: ek[1],
            rotation: Number(ek[2]) - 1
          } : null
        },
        ik = new Set(Sk.map((kk => {
          let [ek] = kk;
          return wk(ek)?.root ?? ek
        }))),
        Gk = (kk, Ck) => {
          const Xk = kk.replace(/_?0$/, "");
          return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
        },
        Vk = new Map;
      for (const [Qk, Jk] of Sk) Vk.set(Jk, Gk(wk(Qk)?.root ?? Qk, Jk));
      const Yk = Sk.reduce(((kk, ek) => {
          let [, Ck] = ek;
          return Math.max(kk, Ck + 1)
        }), 0),
        dk = Array.from({
          length: Yk
        }, ((kk, ek) => ({
          id: ek + 1,
          rotation: 0
        }))),
        uk = new Map,
        Kk = new Map;
      for (const [Qk, Jk] of Sk) {
        const kk = wk(Qk),
          ek = Xk.get(Jk);
        if (void 0 !== ek) {
          const Ck = Vk.get(ek);
          Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "frame"
          }), kk && !Kk.has(kk.root) && Kk.set(kk.root, {
            name: kk.root,
            texture: Ck,
            kind: "frame"
          });
          continue
        }
        const Ck = Vk.get(Jk),
          Sk = kk?.root ?? Qk;
        if (Ck !== Sk && Kk.set(Sk, {
            name: Sk,
            texture: Ck,
            kind: "frame"
          }), kk) {
          const ek = Tk.get(kk.root);
          dk[Jk] = {
            id: ek,
            rotation: kk.rotation
          }, uk.set(Ck, ek), Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "rotation"
          })
        } else uk.set(Ck, Jk + 1)
      }
      for (const Qk of uk.keys()) Kk.delete(Qk);
      for (const [Qk, Jk] of Ck) {
        const kk = uk.get(Jk);
        void 0 === kk || uk.has(Qk) || (uk.set(Qk, kk), Kk.delete(Qk))
      }
      return {
        named: [...uk].sort(((kk, ek) => {
          let [Ck] = kk, [Xk] = ek;
          return Ck < Xk ? -1 : Ck > Xk ? 1 : 0
        })).map((kk => {
          let [ek, Ck] = kk;
          return {
            name: ek,
            id: Ck
          }
        })),
        aliases: [...Kk.values()],
        layers: dk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);