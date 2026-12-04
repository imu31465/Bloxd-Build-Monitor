export const id = 655;
export const ids = [655];
export const modules = {
  56432: (ss, Ms, qs) => {
    qs.d(Ms, {
      ensureLocalBloxdTypes: () => Ds
    });
    var Ps = qs(6472),
      as = qs(56149),
      Ys = qs(56145),
      bs = qs(39804),
      gs = qs(39819),
      vs = qs(39827);
    const Fs = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function zs(ss) {
      return ss.replace(/^\//, "")
    }

    function Xs(ss) {
      return zs((0, gs.r)(ss.name, "")).replace(/\/$/, "")
    }

    function ds(ss) {
      return ss.typesVfsPath.slice(ss.typesVfsPath.lastIndexOf("/") + 1)
    }

    function os(ss) {
      return JSON.stringify({
        name: ss.specifier,
        types: ds(ss)
      }, null, "\t") + "\n"
    }
    async function Bs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const qs = [];
      for await (const [Ps, as] of ss.entries()) {
        const ss = Ms ? `${Ms}/${Ps}` : Ps;
        "directory" !== as.kind ? qs.push(ss) : qs.push(...await Bs(as, ss))
      }
      return qs
    }
    async function Os(ss, Ms, qs) {
      const Ps = Xs(Ms),
        as = await (0, vs.h)(ss, Ps);
      if (!as) return;
      const Ys = new Set([ds(Ms), "package.json"]);
      if (qs)
        for (const vs of Object.keys(Ms.files)) Ys.add(vs);
      const bs = await Bs(as),
        gs = new Set;
      for (const Xs of bs) {
        if (Ys.has(Xs)) continue;
        await (0, vs.B)(ss, `${Ps}/${Xs}`);
        const Ms = Xs.split("/");
        for (let ss = 1; ss < Ms.length; ss++) gs.add(Ms.slice(0, ss).join("/"))
      }
      const Fs = [...gs].sort(((ss, Ms) => Ms.split("/").length - ss.split("/").length));
      for (const Xs of Fs) try {
        await (0, vs.B)(ss, `${Ps}/${Xs}`)
      } catch (zs) {
        if (zs instanceof DOMException && "InvalidModificationError" === zs.name) continue;
        throw zs
      }
    }

    function is(ss) {
      const Ms = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Ps of Object.values(bs.d)) Ms[Ps.specifier] = [`.${Ps.typesVfsPath}`];
      const qs = [];
      for (const Ps of ss)
        for (const ss of Object.keys(Ps.files)) qs.push(zs((0, gs.r)(Ps.name, ss)));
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
          paths: Ms
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...qs]
      }, null, "\t") + "\n"
    }
    async function Ds(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const qs = new Set(Ms.map((ss => ss.name))),
        ds = Object.values(bs.d).flatMap((Ms => {
          const Ps = zs(Ms.typesVfsPath),
            as = `${Xs(Ms)}/package.json`;
          return [...qs.has(Ms.name) ? Object.entries(Ms.files).map((qs => {
            let [Ps, as] = qs;
            return (0, vs.G)(ss, zs((0, gs.r)(Ms.name, Ps)), as)
          })) : [], (0, vs.G)(ss, Ps, Ms.types), (0, vs.G)(ss, as, os(Ms))]
        }));
      await Promise.all([(0, vs.G)(ss, "node_modules/@bloxd/index.d.ts", Ps.default), (0, vs.G)(ss, "node_modules/@bloxd/globals.d.ts", Ys.b), (0, vs.G)(ss, "node_modules/@bloxd/lib.d.ts", as.e), (0, vs.G)(ss, "node_modules/@bloxd/package.json", Fs), (0, vs.G)(ss, "tsconfig.json", is(Ms)), ...ds]), await Promise.all(Object.values(bs.d).map((Ms => Os(ss, Ms, qs.has(Ms.name)))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);