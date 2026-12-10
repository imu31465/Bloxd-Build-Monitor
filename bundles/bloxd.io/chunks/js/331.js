export const id = 331;
export const ids = [331];
export const modules = {
  53627: (ff, tf, If) => {
    If.d(tf, {
      ensureLocalBloxdTypes: () => wf
    });
    var bf = If(6929),
      ef = If(53332),
      Lf = If(53323),
      nf = If(40662),
      Ef = If(40671),
      af = If(40676);
    const df = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function sf(ff) {
      return ff.replace(/^\//, "")
    }

    function Df(ff) {
      return sf((0, Ef.z)(ff.name, "")).replace(/\/$/, "")
    }

    function zf(ff) {
      return ff.typesVfsPath.slice(ff.typesVfsPath.lastIndexOf("/") + 1)
    }

    function uf(ff) {
      return JSON.stringify({
        name: ff.specifier,
        types: zf(ff)
      }, null, "\t") + "\n"
    }
    async function Xf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const If = [];
      for await (const [bf, ef] of ff.entries()) {
        const ff = tf ? `${tf}/${bf}` : bf;
        "directory" !== ef.kind ? If.push(ff) : If.push(...await Xf(ef, ff))
      }
      return If
    }
    async function of(ff, tf, If) {
      const bf = Df(tf),
        ef = await (0, af.o)(ff, bf);
      if (!ef) return;
      const Lf = new Set([zf(tf), "package.json"]);
      if (If)
        for (const af of Object.keys(tf.files)) Lf.add(af);
      const nf = await Xf(ef),
        Ef = new Set;
      for (const Df of nf) {
        if (Lf.has(Df)) continue;
        await (0, af.I)(ff, `${bf}/${Df}`);
        const tf = Df.split("/");
        for (let ff = 1; ff < tf.length; ff++) Ef.add(tf.slice(0, ff).join("/"))
      }
      const df = [...Ef].sort(((ff, tf) => tf.split("/").length - ff.split("/").length));
      for (const Df of df) try {
        await (0, af.I)(ff, `${bf}/${Df}`)
      } catch (sf) {
        if (sf instanceof DOMException && "InvalidModificationError" === sf.name) continue;
        throw sf
      }
    }

    function Cf(ff) {
      const tf = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const bf of Object.values(nf.d)) tf[bf.specifier] = [`.${bf.typesVfsPath}`];
      const If = [];
      for (const bf of ff)
        for (const ff of Object.keys(bf.files)) If.push(sf((0, Ef.z)(bf.name, ff)));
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
          paths: tf
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...If]
      }, null, "\t") + "\n"
    }
    async function wf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const If = new Set(tf.map((ff => ff.name))),
        zf = Object.values(nf.d).flatMap((tf => {
          const bf = sf(tf.typesVfsPath),
            ef = `${Df(tf)}/package.json`;
          return [...If.has(tf.name) ? Object.entries(tf.files).map((If => {
            let [bf, ef] = If;
            return (0, af.Q)(ff, sf((0, Ef.z)(tf.name, bf)), ef)
          })) : [], (0, af.Q)(ff, bf, tf.types), (0, af.Q)(ff, ef, uf(tf))]
        }));
      await Promise.all([(0, af.Q)(ff, "node_modules/@bloxd/index.d.ts", bf.default), (0, af.Q)(ff, "node_modules/@bloxd/globals.d.ts", Lf.d), (0, af.Q)(ff, "node_modules/@bloxd/lib.d.ts", ef.d), (0, af.Q)(ff, "node_modules/@bloxd/package.json", df), (0, af.Q)(ff, "tsconfig.json", Cf(tf)), ...zf]), await Promise.all(Object.values(nf.d).map((tf => of(ff, tf, If.has(tf.name)))))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);