export const id = 378;
export const ids = [378];
export const modules = {
  55443: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      ensureLocalBloxdTypes: () => He
    });
    var Me = Ne(7814),
      qe = Ne(55132),
      ye = Ne(55130),
      Ye = Ne(42191),
      te = Ne(42204),
      le = Ne(42218);
    const se = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Qe(ee) {
      return ee.replace(/^\//, "")
    }

    function xe(ee) {
      return Qe((0, te.r)(ee.name, "")).replace(/\/$/, "")
    }

    function Re(ee) {
      return ee.typesVfsPath.slice(ee.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Le(ee) {
      return JSON.stringify({
        name: ee.specifier,
        types: Re(ee)
      }, null, "\t") + "\n"
    }
    async function me(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Ne = [];
      for await (const [Me, qe] of ee.entries()) {
        const ee = Pe ? `${Pe}/${Me}` : Me;
        "directory" !== qe.kind ? Ne.push(ee) : Ne.push(...await me(qe, ee))
      }
      return Ne
    }
    async function he(ee, Pe, Ne) {
      const Me = xe(Pe),
        qe = await (0, le.m)(ee, Me);
      if (!qe) return;
      const ye = new Set([Re(Pe), "package.json"]);
      if (Ne)
        for (const le of Object.keys(Pe.files)) ye.add(le);
      const Ye = await me(qe),
        te = new Set;
      for (const xe of Ye) {
        if (ye.has(xe)) continue;
        await (0, le.G)(ee, `${Me}/${xe}`);
        const Pe = xe.split("/");
        for (let ee = 1; ee < Pe.length; ee++) te.add(Pe.slice(0, ee).join("/"))
      }
      const se = [...te].sort(((ee, Pe) => Pe.split("/").length - ee.split("/").length));
      for (const xe of se) try {
        await (0, le.G)(ee, `${Me}/${xe}`)
      } catch (Qe) {
        if (Qe instanceof DOMException && "InvalidModificationError" === Qe.name) continue;
        throw Qe
      }
    }

    function ue(ee) {
      const Pe = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Me of Object.values(Ye.f)) Pe[Me.specifier] = [`.${Me.typesVfsPath}`];
      const Ne = [];
      for (const Me of ee)
        for (const ee of Object.keys(Me.files)) Ne.push(Qe((0, te.r)(Me.name, ee)));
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
          paths: Pe
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Ne]
      }, null, "\t") + "\n"
    }
    async function He(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Ne = new Set(Pe.map((ee => ee.name))),
        Re = Object.values(Ye.f).flatMap((Pe => {
          const Me = Qe(Pe.typesVfsPath),
            qe = `${xe(Pe)}/package.json`;
          return [...Ne.has(Pe.name) ? Object.entries(Pe.files).map((Ne => {
            let [Me, qe] = Ne;
            return (0, le.O)(ee, Qe((0, te.r)(Pe.name, Me)), qe)
          })) : [], (0, le.O)(ee, Me, Pe.types), (0, le.O)(ee, qe, Le(Pe))]
        }));
      await Promise.all([(0, le.O)(ee, "node_modules/@bloxd/index.d.ts", Me.default), (0, le.O)(ee, "node_modules/@bloxd/globals.d.ts", ye.d), (0, le.O)(ee, "node_modules/@bloxd/lib.d.ts", qe.c), (0, le.O)(ee, "node_modules/@bloxd/package.json", se), (0, le.O)(ee, "tsconfig.json", ue(Pe)), ...Re]), await Promise.all(Object.values(Ye.f).map((Pe => he(ee, Pe, Ne.has(Pe.name)))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);