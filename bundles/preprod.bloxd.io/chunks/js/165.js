export const id = 165;
export const ids = [165, 167, 206, 207, 210];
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
  11200: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      forgetOwnShaderPack: () => Uk,
      forgetShaderPackActiveHint: () => jk,
      isOtherApiVersion: () => qk,
      isShaderPackActive: () => Zk,
      loadOwnShaderPack: () => yk,
      pageShaderPackValidationVersion: () => bk,
      reconcileStoredShaderPackHint: () => Mk,
      removeShaderPack: () => nk,
      removeShaderPackIf: () => fk,
      replaceShaderPack: () => Rk,
      restoreOwnShaderPack: () => Ak,
      saveShaderPack: () => xk,
      shaderPackNeedsCheck: () => rk,
      storedPackOutcome: () => ak,
      storedShaderPackFiles: () => Qk,
      switchShaderPack: () => ck,
      toStoredShaderPack: () => Kk
    });
    var Xk = Ck(8863),
      Sk = Ck(8856),
      Tk = Ck(34),
      wk = Ck(6471),
      ik = Ck(1108),
      Gk = Ck(6439),
      Vk = Ck(11207),
      Yk = Ck(11176);
    const dk = "shaderPackOwn";
    let uk = null;

    function Kk(kk, ek, Ck) {
      return {
        manifest: kk.manifest,
        files: (0, Xk.z)(kk.files),
        validation: ek,
        ...Ck && {
          listing: Ck
        }
      }
    }

    function Qk(kk) {
      return Object.keys(kk.files).map((ek => ({
        path: ek,
        source: kk.files[ek]
      })))
    }
    let Jk = Promise.resolve();

    function Pk(kk) {
      const ek = Jk.then(kk);
      return Jk = ek.catch((() => {})), ek
    }

    function xk(kk, ek) {
      return Pk((async () => {
        const Ck = await lk(kk, ek);
        return Ck && void 0 === kk.preset && await Tk.d.removeItem(dk), Ck
      }))
    }

    function ck(kk, ek) {
      return Pk((async () => {
        const Ck = await (0, Vk.e)(!0);
        return !(null !== Ck && void 0 === Ck.preset && !await Tk.d.setItem(dk, Ck)) && (null === kk ? (await pk(), !0) : lk(kk, ek))
      }))
    }

    function Ak(kk) {
      return Pk((async () => {
        var ek;
        const Ck = null !== (ek = await Tk.d.getItem(dk)) && void 0 !== ek ? ek : null;
        return null !== Ck && await lk(Ck, kk) ? (await Tk.d.removeItem(dk), Ck) : null
      }))
    }
    async function yk() {
      var kk;
      return null !== (kk = await Tk.d.getItem(dk)) && void 0 !== kk ? kk : null
    }

    function Uk() {
      return Pk((async () => {
        await Tk.d.removeItem(dk)
      }))
    }

    function Rk(kk, ek, Ck) {
      return Pk((async () => JSON.stringify(await (0, Vk.e)()) === JSON.stringify(kk) && (null === ek ? (await pk(), !0) : lk(ek, Ck))))
    }
    async function lk(kk, ek) {
      const Ck = await Tk.d.setItem(Vk.c, kk);
      return Ck && Lk(kk, ek), Ck
    }
    async function pk() {
      await Tk.d.removeItem(Vk.c), (0, ik.j)(null)
    }

    function nk() {
      return Pk(pk)
    }

    function fk(kk) {
      return Pk((async () => {
        const ek = await (0, Vk.e)(!0);
        return !(null === ek || !kk(ek)) && (await pk(), !0)
      }))
    }

    function Zk(kk, ek) {
      return "active" === ak(kk, ek).kind
    }

    function ak(kk, ek) {
      var Ck;
      if (null === kk) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, wk.h)(kk)) return {
        kind: "active"
      };
      if (qk(kk)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Ck = kk.validation) || void 0 === Ck ? void 0 : Ck.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ek) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Xk = rk(kk, ek);
      return !Xk && kk.validation.ok ? {
        kind: "active"
      } : void 0 !== kk.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Xk ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function qk(kk) {
      return !(0, Sk.e)(kk.manifest.apiVersion)
    }

    function bk(kk) {
      return uk ??= kk.lE((0, Yk.shaderPackTextures)()), uk
    }

    function rk(kk, ek) {
      var Ck;
      return (null === (Ck = kk.validation) || void 0 === Ck ? void 0 : Ck.headerVersion) !== bk(ek)
    }

    function Mk(kk) {
      return Pk((async () => {
        const ek = await (0, Vk.e)(!0);
        (null !== kk || null !== ek && null !== (0, wk.k)(ek)) && Lk(ek, kk)
      }))
    }

    function jk() {
      return Pk((async () => {
        (0, ik.j)(null)
      }))
    }

    function Lk(kk, ek) {
      null !== kk && Zk(kk, ek) && !(0, Gk.shaderPackPresetTestStopsForcing)(kk) ? (0, ik.j)(null !== (0, wk.k)(kk) ? "builtIn" : "active") : (0, ik.j)(null)
    }
  },
  11207: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(34);
    const Sk = "shaderPack";
    async function Tk() {
      var kk;
      let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Xk.d.getItem(Sk, ek)) && void 0 !== kk ? kk : null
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