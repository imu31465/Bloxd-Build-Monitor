export const id = 166;
export const ids = [166, 167, 206];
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
  42894: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      ShaderPackPage: () => Kk,
      harnessShaderPackMode: () => xk,
      setHarnessUrlShaderPack: () => Pk,
      shaderPackPage: () => Jk
    });
    var Xk = Ck(116),
      Sk = (Ck(6452), Ck(6471)),
      Tk = Ck(6455),
      wk = (Ck(8856), Ck(6450)),
      ik = Ck(1108),
      Gk = Ck(11207),
      Vk = Ck(6439),
      Yk = Ck(6468);
    Ck(11176);
    const dk = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      uk = {
        status: "none"
      };
    class Kk {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, wk.i)(Xk.featureFlags.settings.canUseShaderPacks) && !(0, Yk.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Qk().then((kk => {
            kk && (0, ik.j)(null)
          })), this.stored;
          this.prefetchHint() && !(0, ik.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, wk.h)(Xk.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const kk = await this.load();
        return "active" === kk.status ? kk.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, Tk.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((kk => "active" === kk.status && (0, Vk.shaderPackPresetTestDroppedHere)(kk.pack) ? uk : kk))
      }
      hasNone() {
        var kk;
        return "none" === (null === (kk = this.resolved) || void 0 === kk ? void 0 : kk.status)
      }
      presetLabel(kk) {
        var ek, Ck;
        return kk && "active" === (null === (ek = this.resolved) || void 0 === ek ? void 0 : ek.status) ? null !== (Ck = this.resolved.pack.preset) && void 0 !== Ck ? Ck : "custom" : "none"
      }
      block(kk) {
        this.resolved = {
          status: "blocked",
          messageKey: kk,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const kk = this.read().catch((kk => (console.error("Failed to load the shader pack", kk), uk))).then((ek => (this.pagePack === kk && (this.resolved = ek), ek)));
          this.pagePack = kk
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([Ck.e(106), Ck.e(202), Ck.e(203), Ck.e(209)]).then((() => Ck(55278))).then((kk => (kk.prefetchCompiler(), kk))), this.compiling
      }
      async readStored() {
        const kk = await Qk();
        if (!kk) return kk;
        const ek = null !== (0, Sk.k)(kk);
        void 0 === kk.preset || ek || Ck.e(341).then((() => Ck(44569))).catch((() => {}));
        return (ek ? Ck.e(210).then((() => Ck(11200))).then((kk => {
          let {
            reconcileStoredShaderPackHint: ek
          } = kk;
          return () => ek(null)
        })) : this.compiler().then((kk => kk.reconcileHint))).then((async kk => (await this.pagePack, kk()))).catch((kk => {
          console.error("Failed to correct the shader pack hint", kk)
        })), kk
      }
      async read() {
        const kk = await this.preload();
        if (!kk) return (0, Yk.shaderPackPresetV2LowHere)() ? dk : null !== null ? null : uk;
        const ek = (0, Sk.k)(kk);
        if (null === ek) return (await this.compiler()).compilePagePack(kk);
        if (!await (0, Sk.o)(kk)) return uk;
        const {
          name: Ck
        } = kk.manifest;
        return {
          status: "active",
          pack: {
            name: Ck,
            builtIn: ek,
            ...kk.preset && {
              preset: kk.preset,
              presetCopy: kk
            }
          }
        }
      }
    }
    async function Qk() {
      if (!(0, wk.l)(Xk.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const kk = await (0, Gk.e)(!0);
        return kk || (0, ik.j)("none"), await (0, Yk.startShaderPackPresetV2)(kk), kk
      } catch (kk) {
        return console.error("Failed to read the stored shader pack", kk), (0, ik.j)(null), null
      }
    }
    const Jk = new Kk;

    function Pk(kk, ek) {}

    function xk() {
      return null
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