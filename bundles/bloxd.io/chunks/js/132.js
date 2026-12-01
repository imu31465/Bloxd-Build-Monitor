export const id = 132;
export const ids = [132, 134, 155, 156];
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
  7978: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      forgetShaderPackActiveHint: () => bx,
      isOtherApiVersion: () => Fx,
      isShaderPackActive: () => Px,
      isShaderPackChangePending: () => Yx,
      markShaderPackChangePending: () => Wx,
      pageShaderPackValidationVersion: () => ux,
      reconcileStoredShaderPackHint: () => Gx,
      removeShaderPack: () => ax,
      replaceShaderPack: () => Ax,
      saveShaderPack: () => Nx,
      shaderPackNeedsCheck: () => dx,
      storedPackOutcome: () => zx,
      storedShaderPackFiles: () => Xx,
      toStoredShaderPack: () => ix
    });
    var rx = Ox(6243),
      Kx = Ox(6239),
      hx = Ox(29),
      cx = Ox(842),
      Jx = Ox(7981),
      tx = Ox(7953),
      Sx = Ox(840);
    const Dx = "shaderPackChangePending";
    let ox = null;

    function ix(xx, Hx, Ox) {
      return {
        manifest: xx.manifest,
        files: (0, rx.t)(xx.files),
        validation: Hx,
        ...Ox && {
          listing: Ox
        }
      }
    }

    function Xx(xx) {
      return Object.keys(xx.files).map((Hx => ({
        path: Hx,
        source: xx.files[Hx]
      })))
    }
    let Ix = Promise.resolve();

    function jx(xx) {
      const Hx = Ix.then(xx);
      return Ix = Hx.catch((() => {})), Hx
    }

    function Nx(xx, Hx) {
      return jx((async () => {
        const Ox = await fx(xx, Hx);
        return Ox && (0, Sx.p)(), Ox
      }))
    }

    function Ax(xx, Hx, Ox) {
      return jx((async () => JSON.stringify(await (0, Jx.e)()) === JSON.stringify(xx) && (null === Hx ? (await Tx(), !0) : fx(Hx, Ox))))
    }
    async function fx(xx, Hx) {
      const Ox = await hx.e.setItem(Jx.d, xx);
      return Ox && Mx(xx, Hx), Ox
    }
    async function Tx() {
      await hx.e.removeItem(Jx.d), hx.g.removeItem(cx.c)
    }

    function ax() {
      return jx(Tx)
    }

    function Px(xx, Hx) {
      return "active" === zx(xx, Hx).kind
    }

    function zx(xx, Hx) {
      var Ox;
      return null === xx ? {
        kind: "none",
        reason: "nothingStored"
      } : Fx(xx) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) || xx.validation.fromRecheck ? null === Hx ? {
        kind: "none",
        reason: "noCompiler"
      } : dx(xx, Hx) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : xx.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Wx() {
      hx.j.setItem(Dx, performance.timeOrigin)
    }

    function Yx() {
      return hx.j.getItem(Dx) === performance.timeOrigin
    }

    function Fx(xx) {
      return !(0, Kx.j)(xx.manifest.apiVersion)
    }

    function ux(xx) {
      return ox ??= xx.tL((0, tx.shaderPackTextures)()), ox
    }

    function dx(xx, Hx) {
      var Ox;
      return (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.headerVersion) !== ux(Hx)
    }

    function Gx(xx) {
      return jx((async () => {
        Mx(await (0, Jx.e)(!0), xx)
      }))
    }

    function bx() {
      return jx((async () => {
        hx.g.removeItem(cx.c)
      }))
    }

    function Mx(xx, Hx) {
      Px(xx, Hx) ? hx.g.setItem(cx.c, !0) : hx.g.removeItem(cx.c)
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