export const id = 625;
export const ids = [625];
export const modules = {
  54871: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      ensureLocalBloxdTypes: () => Ax
    });
    var rx = Ox(5919),
      Kx = Ox(54775),
      hx = Ox(54768),
      cx = Ox(39194),
      Jx = Ox(39203),
      tx = Ox(39216);
    const Sx = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Dx(xx) {
      return xx.replace(/^\//, "")
    }

    function ox(xx) {
      return Dx((0, Jx.x)(xx.name, "")).replace(/\/$/, "")
    }

    function ix(xx) {
      return xx.typesVfsPath.slice(xx.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Xx(xx) {
      return JSON.stringify({
        name: xx.specifier,
        types: ix(xx)
      }, null, "\t") + "\n"
    }
    async function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Ox = [];
      for await (const [rx, Kx] of xx.entries()) {
        const xx = Hx ? `${Hx}/${rx}` : rx;
        "directory" !== Kx.kind ? Ox.push(xx) : Ox.push(...await Ix(Kx, xx))
      }
      return Ox
    }
    async function jx(xx, Hx, Ox) {
      const rx = ox(Hx),
        Kx = await (0, tx.j)(xx, rx);
      if (!Kx) return;
      const hx = new Set([ix(Hx), "package.json"]);
      if (Ox)
        for (const tx of Object.keys(Hx.files)) hx.add(tx);
      const cx = await Ix(Kx),
        Jx = new Set;
      for (const ox of cx) {
        if (hx.has(ox)) continue;
        await (0, tx.E)(xx, `${rx}/${ox}`);
        const Hx = ox.split("/");
        for (let xx = 1; xx < Hx.length; xx++) Jx.add(Hx.slice(0, xx).join("/"))
      }
      const Sx = [...Jx].sort(((xx, Hx) => Hx.split("/").length - xx.split("/").length));
      for (const ox of Sx) try {
        await (0, tx.E)(xx, `${rx}/${ox}`)
      } catch (Dx) {
        if (Dx instanceof DOMException && "InvalidModificationError" === Dx.name) continue;
        throw Dx
      }
    }

    function Nx(xx) {
      const Hx = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const rx of Object.values(cx.f)) Hx[rx.specifier] = [`.${rx.typesVfsPath}`];
      const Ox = [];
      for (const rx of xx)
        for (const xx of Object.keys(rx.files)) Ox.push(Dx((0, Jx.x)(rx.name, xx)));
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
          paths: Hx
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Ox]
      }, null, "\t") + "\n"
    }
    async function Ax(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Ox = new Set(Hx.map((xx => xx.name))),
        ix = Object.values(cx.f).flatMap((Hx => {
          const rx = Dx(Hx.typesVfsPath),
            Kx = `${ox(Hx)}/package.json`;
          return [...Ox.has(Hx.name) ? Object.entries(Hx.files).map((Ox => {
            let [rx, Kx] = Ox;
            return (0, tx.O)(xx, Dx((0, Jx.x)(Hx.name, rx)), Kx)
          })) : [], (0, tx.O)(xx, rx, Hx.types), (0, tx.O)(xx, Kx, Xx(Hx))]
        }));
      await Promise.all([(0, tx.O)(xx, "node_modules/@bloxd/index.d.ts", rx.default), (0, tx.O)(xx, "node_modules/@bloxd/globals.d.ts", hx.c), (0, tx.O)(xx, "node_modules/@bloxd/lib.d.ts", Kx.c), (0, tx.O)(xx, "node_modules/@bloxd/package.json", Sx), (0, tx.O)(xx, "tsconfig.json", Nx(Hx)), ...ix]), await Promise.all(Object.values(cx.f).map((Hx => jx(xx, Hx, Ox.has(Hx.name)))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);