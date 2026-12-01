export const id = 133;
export const ids = [133, 134, 155];
export const modules = {
  6239: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.j,
      i: () => Kx,
      j: () => rx.m
    });
    var rx = Ox(6243);
    const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
      strict: xx,
      program: Hx
    })))))
  },
  41609: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ShaderPackPage: () => Sx,
      harnessShaderPackMode: () => Xx,
      setHarnessUrlShaderPack: () => ix,
      shaderPackPage: () => ox
    });
    var rx = Ox(99),
      Kx = Ox(29),
      hx = (Ox(5007), Ox(6239), Ox(5005)),
      cx = Ox(842),
      Jx = Ox(7981);
    Ox(7953);
    const tx = {
      status: "none"
    };
    class Sx {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, hx.d)(rx.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), Dx().then((xx => {
            xx && Kx.g.removeItem(cx.c)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, hx.c)(rx.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const xx = await this.load();
        return "active" === xx.status ? xx.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((xx => (console.error("Failed to load the shader pack", xx), tx))).then((xx => (this.resolved ??= xx, xx))), this.pagePack
      }
      hasNone() {
        var xx;
        return "none" === (null === (xx = this.resolved) || void 0 === xx ? void 0 : xx.status)
      }
      block(xx) {
        this.resolved = {
          status: "blocked",
          messageKey: xx,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([Ox.e(92), Ox.e(153), Ox.e(159)]).then((() => Ox(55112))).then((xx => (xx.prefetchCompiler(), xx))), this.compiling
      }
      async readStored() {
        const xx = await Dx();
        return xx && this.compiler().then((xx => xx.reconcileHint())).catch((xx => {
          console.error("Failed to correct the shader pack hint", xx)
        })), xx
      }
      async read() {
        const xx = await this.preload();
        return xx ? (await this.compiler()).compilePagePack(xx) : tx
      }
    }
    async function Dx() {
      if (!(0, hx.g)(rx.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const xx = await (0, Jx.e)(!0);
        return xx || Kx.g.setItem(cx.c, !1), xx
      } catch (xx) {
        return console.error("Failed to read the stored shader pack", xx), Kx.g.removeItem(cx.c), null
      }
    }
    const ox = new Sx;

    function ix(xx, Hx) {}

    function Xx() {
      return null
    }
  },
  7981: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => hx
    });
    var rx = Ox(29);
    const Kx = "shaderPack";
    async function hx() {
      var xx;
      let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
    }
  },
  7953: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      loadShaderPackTextures: () => cx,
      shaderPackTextures: () => Jx
    });
    var rx = Ox(6243);
    let Kx = null,
      hx = null;

    function cx() {
      return hx ??= Promise.all([Ox.e(86), Ox.e(215)]).then((() => Ox(43250))).then((xx => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Hx,
          textureNameToIndex: Ox,
          textureAnimationData: hx
        } = xx;
        return Kx ??= (0, rx.k)(Ox, hx, Hx), Kx
      })), hx
    }

    function Jx() {
      if (null === Kx) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kx
    }
  },
  6243: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => cx,
      j: () => rx,
      k: () => jx,
      l: () => ox,
      m: () => Kx,
      q: () => hx,
      s: () => Sx,
      t: () => Dx,
      u: () => ix
    });
    const rx = 5;

    function Kx(xx) {
      return xx === rx
    }

    function hx(xx) {
      return [...xx.features]
    }
    const cx = 262144,
      Jx = 256,
      tx = 256;

    function Sx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return "The pack has no files.";
      const Hx = [];
      for (const [Ox, rx] of Object.entries(xx)) {
        if ("string" !== typeof rx) return `${Ox} isn't text.`;
        Hx.push({
          path: Ox,
          source: rx
        })
      }
      return Hx.sort(((xx, Hx) => ox(xx.path, Hx.path))),
        function(xx) {
          if (0 === xx.length) return "The pack has no .wgsl files.";
          if (xx.length > Jx) return `The pack has more than ${Jx} .wgsl files.`;
          const Hx = new Set;
          for (const {
              path: Ox
            }
            of xx) {
            const xx = Xx(Ox);
            if (null !== xx) return xx;
            if (Hx.has(Ox)) return `The pack has two files at ${Ox}.`;
            Hx.add(Ox)
          }
          return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
        }(Hx) ?? Hx
    }

    function Dx(xx) {
      const Hx = {};
      for (const Ox of xx) Hx[Ox.path] = Ox.source;
      return Hx
    }

    function ox(xx, Hx) {
      return xx < Hx ? -1 : xx > Hx ? 1 : 0
    }

    function ix(xx) {
      const Hx = new TextEncoder;
      let Ox = 0;
      for (const {
          source: rx
        }
        of xx) Ox += Hx.encode(rx).byteLength;
      return Ox
    }

    function Xx(xx) {
      if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
      if (xx.length > tx) return `A file path is over ${tx} characters.`;
      if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
      return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
    }
    const Ix = /^(.*)\[rot\[([1-4])$/;

    function jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const rx = new Map;
      Hx.forEach(((xx, Hx) => {
        let {
          numAnimStates: Ox,
          animStartIdx: Kx
        } = xx;
        for (let hx = 1; hx < Ox; hx++) rx.set(Kx + hx - 1, Hx)
      }));
      const Kx = Object.entries(xx),
        hx = new Map;
      for (const [jx, Nx] of Kx) {
        const xx = Ix.exec(jx);
        "1" === xx?.[2] && hx.set(xx[1], Nx + 1)
      }
      const cx = xx => {
          const Hx = Ix.exec(xx);
          return Hx && hx.has(Hx[1]) ? {
            root: Hx[1],
            rotation: Number(Hx[2]) - 1
          } : null
        },
        Jx = new Set(Kx.map((xx => {
          let [Hx] = xx;
          return cx(Hx)?.root ?? Hx
        }))),
        tx = (xx, Ox) => {
          const rx = xx.replace(/_?0$/, "");
          return (Hx[Ox]?.numAnimStates ?? 0) > 1 && !Jx.has(rx) ? rx : xx
        },
        Sx = new Map;
      for (const [Ix, jx] of Kx) Sx.set(jx, tx(cx(Ix)?.root ?? Ix, jx));
      const Dx = Kx.reduce(((xx, Hx) => {
          let [, Ox] = Hx;
          return Math.max(xx, Ox + 1)
        }), 0),
        ox = Array.from({
          length: Dx
        }, ((xx, Hx) => ({
          id: Hx + 1,
          rotation: 0
        }))),
        ix = new Map,
        Xx = new Map;
      for (const [Ix, jx] of Kx) {
        const xx = cx(Ix),
          Hx = rx.get(jx);
        if (void 0 !== Hx) {
          const Ox = Sx.get(Hx);
          Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "frame"
          }), xx && !Xx.has(xx.root) && Xx.set(xx.root, {
            name: xx.root,
            texture: Ox,
            kind: "frame"
          });
          continue
        }
        const Ox = Sx.get(jx),
          Kx = xx?.root ?? Ix;
        if (Ox !== Kx && Xx.set(Kx, {
            name: Kx,
            texture: Ox,
            kind: "frame"
          }), xx) {
          const Hx = hx.get(xx.root);
          ox[jx] = {
            id: Hx,
            rotation: xx.rotation
          }, ix.set(Ox, Hx), Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "rotation"
          })
        } else ix.set(Ox, jx + 1)
      }
      for (const Ix of ix.keys()) Xx.delete(Ix);
      for (const [Ix, jx] of Ox) {
        const xx = ix.get(jx);
        void 0 === xx || ix.has(Ix) || (ix.set(Ix, xx), Xx.delete(Ix))
      }
      return {
        named: [...ix].sort(((xx, Hx) => {
          let [Ox] = xx, [rx] = Hx;
          return Ox < rx ? -1 : Ox > rx ? 1 : 0
        })).map((xx => {
          let [Hx, Ox] = xx;
          return {
            name: Hx,
            id: Ox
          }
        })),
        aliases: [...Xx.values()],
        layers: ox
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);