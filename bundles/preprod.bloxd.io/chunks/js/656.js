export const id = 656;
export const ids = [656];
export const modules = {
  56423: (ss, ds, xs) => {
    xs.d(ds, {
      ensureLocalBloxdTypes: () => is
    });
    var fs = xs(6570),
      Bs = xs(56131),
      Gs = xs(56124),
      Ys = xs(40003),
      Xs = xs(40014),
      rs = xs(40025);
    const Es = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function qs(ss) {
      return ss.replace(/^\//, "")
    }

    function Ns(ss) {
      return qs((0, Xs.v)(ss.name, "")).replace(/\/$/, "")
    }

    function Ks(ss) {
      return ss.typesVfsPath.slice(ss.typesVfsPath.lastIndexOf("/") + 1)
    }

    function ws(ss) {
      return JSON.stringify({
        name: ss.specifier,
        types: Ks(ss)
      }, null, "\t") + "\n"
    }
    async function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const xs = [];
      for await (const [fs, Bs] of ss.entries()) {
        const ss = ds ? `${ds}/${fs}` : fs;
        "directory" !== Bs.kind ? xs.push(ss) : xs.push(...await Ls(Bs, ss))
      }
      return xs
    }
    async function Vs(ss, ds, xs) {
      const fs = Ns(ds),
        Bs = await (0, rs.o)(ss, fs);
      if (!Bs) return;
      const Gs = new Set([Ks(ds), "package.json"]);
      if (xs)
        for (const rs of Object.keys(ds.files)) Gs.add(rs);
      const Ys = await Ls(Bs),
        Xs = new Set;
      for (const Ns of Ys) {
        if (Gs.has(Ns)) continue;
        await (0, rs.H)(ss, `${fs}/${Ns}`);
        const ds = Ns.split("/");
        for (let ss = 1; ss < ds.length; ss++) Xs.add(ds.slice(0, ss).join("/"))
      }
      const Es = [...Xs].sort(((ss, ds) => ds.split("/").length - ss.split("/").length));
      for (const Ns of Es) try {
        await (0, rs.H)(ss, `${fs}/${Ns}`)
      } catch (qs) {
        if (qs instanceof DOMException && "InvalidModificationError" === qs.name) continue;
        throw qs
      }
    }

    function Fs(ss) {
      const ds = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const fs of Object.values(Ys.f)) ds[fs.specifier] = [`.${fs.typesVfsPath}`];
      const xs = [];
      for (const fs of ss)
        for (const ss of Object.keys(fs.files)) xs.push(qs((0, Xs.v)(fs.name, ss)));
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
          paths: ds
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...xs]
      }, null, "\t") + "\n"
    }
    async function is(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const xs = new Set(ds.map((ss => ss.name))),
        Ks = Object.values(Ys.f).flatMap((ds => {
          const fs = qs(ds.typesVfsPath),
            Bs = `${Ns(ds)}/package.json`;
          return [...xs.has(ds.name) ? Object.entries(ds.files).map((xs => {
            let [fs, Bs] = xs;
            return (0, rs.O)(ss, qs((0, Xs.v)(ds.name, fs)), Bs)
          })) : [], (0, rs.O)(ss, fs, ds.types), (0, rs.O)(ss, Bs, ws(ds))]
        }));
      await Promise.all([(0, rs.O)(ss, "node_modules/@bloxd/index.d.ts", fs.default), (0, rs.O)(ss, "node_modules/@bloxd/globals.d.ts", Gs.c), (0, rs.O)(ss, "node_modules/@bloxd/lib.d.ts", Bs.c), (0, rs.O)(ss, "node_modules/@bloxd/package.json", Es), (0, rs.O)(ss, "tsconfig.json", Fs(ds)), ...Ks]), await Promise.all(Object.values(Ys.f).map((ds => Vs(ss, ds, xs.has(ds.name)))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);