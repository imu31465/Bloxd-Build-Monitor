export const id = 663;
export const ids = [663];
export const modules = {
  56938: (xx, px, gx) => {
    gx.d(px, {
      ensureLocalBloxdTypes: () => cx
    });
    var Zx = gx(6793),
      Px = gx(56669),
      Ux = gx(56663),
      bx = gx(40383),
      Fx = gx(40395),
      fx = gx(40408);
    const zx = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function kx(xx) {
      return xx.replace(/^\//, "")
    }

    function sx(xx) {
      return kx((0, Fx.x)(xx.name, "")).replace(/\/$/, "")
    }

    function ax(xx) {
      return xx.typesVfsPath.slice(xx.typesVfsPath.lastIndexOf("/") + 1)
    }

    function wx(xx) {
      return JSON.stringify({
        name: xx.specifier,
        types: ax(xx)
      }, null, "\t") + "\n"
    }
    async function Nx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const gx = [];
      for await (const [Zx, Px] of xx.entries()) {
        const xx = px ? `${px}/${Zx}` : Zx;
        "directory" !== Px.kind ? gx.push(xx) : gx.push(...await Nx(Px, xx))
      }
      return gx
    }
    async function lx(xx, px, gx) {
      const Zx = sx(px),
        Px = await (0, fx.m)(xx, Zx);
      if (!Px) return;
      const Ux = new Set([ax(px), "package.json"]);
      if (gx)
        for (const fx of Object.keys(px.files)) Ux.add(fx);
      const bx = await Nx(Px),
        Fx = new Set;
      for (const sx of bx) {
        if (Ux.has(sx)) continue;
        await (0, fx.E)(xx, `${Zx}/${sx}`);
        const px = sx.split("/");
        for (let xx = 1; xx < px.length; xx++) Fx.add(px.slice(0, xx).join("/"))
      }
      const zx = [...Fx].sort(((xx, px) => px.split("/").length - xx.split("/").length));
      for (const sx of zx) try {
        await (0, fx.E)(xx, `${Zx}/${sx}`)
      } catch (kx) {
        if (kx instanceof DOMException && "InvalidModificationError" === kx.name) continue;
        throw kx
      }
    }

    function Ix(xx) {
      const px = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Zx of Object.values(bx.f)) px[Zx.specifier] = [`.${Zx.typesVfsPath}`];
      const gx = [];
      for (const Zx of xx)
        for (const xx of Object.keys(Zx.files)) gx.push(kx((0, Fx.x)(Zx.name, xx)));
      return JSON.stringify({
        compilerOptions: {
          allowJs: !0,
          checkJs: !1,
          strict: !1,
          module: "ESNext",
          moduleResolution: "bundler",
          target: "ES2015",
          noEmit: !0,
          noLib: !0,
          skipLibCheck: !0,
          baseUrl: ".",
          paths: px
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...gx]
      }, null, "\t") + "\n"
    }
    async function cx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const gx = new Set(px.map((xx => xx.name))),
        ax = Object.values(bx.f).flatMap((px => {
          const Zx = kx(px.typesVfsPath),
            Px = `${sx(px)}/package.json`;
          return [...gx.has(px.name) ? Object.entries(px.files).map((gx => {
            let [Zx, Px] = gx;
            return (0, fx.K)(xx, kx((0, Fx.x)(px.name, Zx)), Px)
          })) : [], (0, fx.K)(xx, Zx, px.types), (0, fx.K)(xx, Px, wx(px))]
        }));
      await Promise.all([(0, fx.K)(xx, "node_modules/@bloxd/index.d.ts", Zx.default), (0, fx.K)(xx, "node_modules/@bloxd/globals.d.ts", Ux.b), (0, fx.K)(xx, "node_modules/@bloxd/lib.d.ts", Px.d), (0, fx.K)(xx, "node_modules/@bloxd/package.json", zx), (0, fx.K)(xx, "tsconfig.json", Ix(px)), ...ax]), await Promise.all(Object.values(bx.f).map((px => lx(xx, px, gx.has(px.name)))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);