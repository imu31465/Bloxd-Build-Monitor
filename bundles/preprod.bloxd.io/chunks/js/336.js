export const id = 336;
export const ids = [336];
export const modules = {
  53810: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      ensureLocalBloxdTypes: () => Sx
    });
    var Kx = Hx(7126),
      rx = Hx(53494),
      vx = Hx(53485),
      Bx = Hx(40844),
      ox = Hx(40851),
      fx = Hx(40869);
    const cx = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Tx(xx) {
      return xx.replace(/^\//, "")
    }

    function px(xx) {
      return Tx((0, ox.u)(xx.name, "")).replace(/\/$/, "")
    }

    function hx(xx) {
      return xx.typesVfsPath.slice(xx.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Px(xx) {
      return JSON.stringify({
        name: xx.specifier,
        types: hx(xx)
      }, null, "\t") + "\n"
    }
    async function Zx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Hx = [];
      for await (const [Kx, rx] of xx.entries()) {
        const xx = Ex ? `${Ex}/${Kx}` : Kx;
        "directory" !== rx.kind ? Hx.push(xx) : Hx.push(...await Zx(rx, xx))
      }
      return Hx
    }
    async function jx(xx, Ex, Hx) {
      const Kx = px(Ex),
        rx = await (0, fx.k)(xx, Kx);
      if (!rx) return;
      const vx = new Set([hx(Ex), "package.json"]);
      if (Hx)
        for (const fx of Object.keys(Ex.files)) vx.add(fx);
      const Bx = await Zx(rx),
        ox = new Set;
      for (const px of Bx) {
        if (vx.has(px)) continue;
        await (0, fx.A)(xx, `${Kx}/${px}`);
        const Ex = px.split("/");
        for (let xx = 1; xx < Ex.length; xx++) ox.add(Ex.slice(0, xx).join("/"))
      }
      const cx = [...ox].sort(((xx, Ex) => Ex.split("/").length - xx.split("/").length));
      for (const px of cx) try {
        await (0, fx.A)(xx, `${Kx}/${px}`)
      } catch (Tx) {
        if (Tx instanceof DOMException && "InvalidModificationError" === Tx.name) continue;
        throw Tx
      }
    }

    function Yx(xx) {
      const Ex = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Kx of Object.values(Bx.f)) Ex[Kx.specifier] = [`.${Kx.typesVfsPath}`];
      const Hx = [];
      for (const Kx of xx)
        for (const xx of Object.keys(Kx.files)) Hx.push(Tx((0, ox.u)(Kx.name, xx)));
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
          paths: Ex
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Hx]
      }, null, "\t") + "\n"
    }
    async function Sx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Hx = new Set(Ex.map((xx => xx.name))),
        hx = Object.values(Bx.f).flatMap((Ex => {
          const Kx = Tx(Ex.typesVfsPath),
            rx = `${px(Ex)}/package.json`;
          return [...Hx.has(Ex.name) ? Object.entries(Ex.files).map((Hx => {
            let [Kx, rx] = Hx;
            return (0, fx.H)(xx, Tx((0, ox.u)(Ex.name, Kx)), rx)
          })) : [], (0, fx.H)(xx, Kx, Ex.types), (0, fx.H)(xx, rx, Px(Ex))]
        }));
      await Promise.all([(0, fx.H)(xx, "node_modules/@bloxd/index.d.ts", Kx.default), (0, fx.H)(xx, "node_modules/@bloxd/globals.d.ts", vx.d), (0, fx.H)(xx, "node_modules/@bloxd/lib.d.ts", rx.c), (0, fx.H)(xx, "node_modules/@bloxd/package.json", cx), (0, fx.H)(xx, "tsconfig.json", Yx(Ex)), ...hx]), await Promise.all(Object.values(Bx.f).map((Ex => jx(xx, Ex, Hx.has(Ex.name)))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);