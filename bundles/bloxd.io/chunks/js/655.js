export const id = 655;
export const ids = [655];
export const modules = {
  56407: (ss, Cs, ts) => {
    ts.d(Cs, {
      ensureLocalBloxdTypes: () => Ms
    });
    var ks = ts(6620),
      os = ts(56110),
      Es = ts(56105),
      Ps = ts(39919),
      Os = ts(39930),
      zs = ts(39940);
    const hs = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function ps(ss) {
      return ss.replace(/^\//, "")
    }

    function xs(ss) {
      return ps((0, Os.q)(ss.name, "")).replace(/\/$/, "")
    }

    function Ds(ss) {
      return ss.typesVfsPath.slice(ss.typesVfsPath.lastIndexOf("/") + 1)
    }

    function qs(ss) {
      return JSON.stringify({
        name: ss.specifier,
        types: Ds(ss)
      }, null, "\t") + "\n"
    }
    async function fs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const ts = [];
      for await (const [ks, os] of ss.entries()) {
        const ss = Cs ? `${Cs}/${ks}` : ks;
        "directory" !== os.kind ? ts.push(ss) : ts.push(...await fs(os, ss))
      }
      return ts
    }
    async function Hs(ss, Cs, ts) {
      const ks = xs(Cs),
        os = await (0, zs.k)(ss, ks);
      if (!os) return;
      const Es = new Set([Ds(Cs), "package.json"]);
      if (ts)
        for (const zs of Object.keys(Cs.files)) Es.add(zs);
      const Ps = await fs(os),
        Os = new Set;
      for (const xs of Ps) {
        if (Es.has(xs)) continue;
        await (0, zs.v)(ss, `${ks}/${xs}`);
        const Cs = xs.split("/");
        for (let ss = 1; ss < Cs.length; ss++) Os.add(Cs.slice(0, ss).join("/"))
      }
      const hs = [...Os].sort(((ss, Cs) => Cs.split("/").length - ss.split("/").length));
      for (const xs of hs) try {
        await (0, zs.v)(ss, `${ks}/${xs}`)
      } catch (ps) {
        if (ps instanceof DOMException && "InvalidModificationError" === ps.name) continue;
        throw ps
      }
    }

    function Ts(ss) {
      const Cs = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const ks of Object.values(Ps.d)) Cs[ks.specifier] = [`.${ks.typesVfsPath}`];
      const ts = [];
      for (const ks of ss)
        for (const ss of Object.keys(ks.files)) ts.push(ps((0, Os.q)(ks.name, ss)));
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
          paths: Cs
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...ts]
      }, null, "\t") + "\n"
    }
    async function Ms(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const ts = new Set(Cs.map((ss => ss.name))),
        Ds = Object.values(Ps.d).flatMap((Cs => {
          const ks = ps(Cs.typesVfsPath),
            os = `${xs(Cs)}/package.json`;
          return [...ts.has(Cs.name) ? Object.entries(Cs.files).map((ts => {
            let [ks, os] = ts;
            return (0, zs.F)(ss, ps((0, Os.q)(Cs.name, ks)), os)
          })) : [], (0, zs.F)(ss, ks, Cs.types), (0, zs.F)(ss, os, qs(Cs))]
        }));
      await Promise.all([(0, zs.F)(ss, "node_modules/@bloxd/index.d.ts", ks.default), (0, zs.F)(ss, "node_modules/@bloxd/globals.d.ts", Es.c), (0, zs.F)(ss, "node_modules/@bloxd/lib.d.ts", os.e), (0, zs.F)(ss, "node_modules/@bloxd/package.json", hs), (0, zs.F)(ss, "tsconfig.json", Ts(Cs)), ...Ds]), await Promise.all(Object.values(Ps.d).map((Cs => Hs(ss, Cs, ts.has(Cs.name)))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);