export const id = 637;
export const ids = [637];
export const modules = {
  55171: (ee, Me, Pe) => {
    Pe.d(Me, {
      ensureLocalBloxdTypes: () => Re
    });
    var Be = Pe(5899),
      fe = Pe(55052),
      Ee = Pe(55049),
      Ne = Pe(39311),
      Qe = Pe(39316),
      Fe = Pe(39330);
    const ge = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Ue(ee) {
      return ee.replace(/^\//, "")
    }

    function Ke(ee) {
      return Ue((0, Qe.z)(ee.name, "")).replace(/\/$/, "")
    }

    function ke(ee) {
      return ee.typesVfsPath.slice(ee.typesVfsPath.lastIndexOf("/") + 1)
    }

    function ie(ee) {
      return JSON.stringify({
        name: ee.specifier,
        types: ke(ee)
      }, null, "\t") + "\n"
    }
    async function de(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Pe = [];
      for await (const [Be, fe] of ee.entries()) {
        const ee = Me ? `${Me}/${Be}` : Be;
        "directory" !== fe.kind ? Pe.push(ee) : Pe.push(...await de(fe, ee))
      }
      return Pe
    }
    async function me(ee, Me, Pe) {
      const Be = Ke(Me),
        fe = await (0, Fe.m)(ee, Be);
      if (!fe) return;
      const Ee = new Set([ke(Me), "package.json"]);
      if (Pe)
        for (const Fe of Object.keys(Me.files)) Ee.add(Fe);
      const Ne = await de(fe),
        Qe = new Set;
      for (const Ke of Ne) {
        if (Ee.has(Ke)) continue;
        await (0, Fe.A)(ee, `${Be}/${Ke}`);
        const Me = Ke.split("/");
        for (let ee = 1; ee < Me.length; ee++) Qe.add(Me.slice(0, ee).join("/"))
      }
      const ge = [...Qe].sort(((ee, Me) => Me.split("/").length - ee.split("/").length));
      for (const Ke of ge) try {
        await (0, Fe.A)(ee, `${Be}/${Ke}`)
      } catch (Ue) {
        if (Ue instanceof DOMException && "InvalidModificationError" === Ue.name) continue;
        throw Ue
      }
    }

    function Oe(ee) {
      const Me = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Be of Object.values(Ne.e)) Me[Be.specifier] = [`.${Be.typesVfsPath}`];
      const Pe = [];
      for (const Be of ee)
        for (const ee of Object.keys(Be.files)) Pe.push(Ue((0, Qe.z)(Be.name, ee)));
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
          paths: Me
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Pe]
      }, null, "\t") + "\n"
    }
    async function Re(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Pe = new Set(Me.map((ee => ee.name))),
        ke = Object.values(Ne.e).flatMap((Me => {
          const Be = Ue(Me.typesVfsPath),
            fe = `${Ke(Me)}/package.json`;
          return [...Pe.has(Me.name) ? Object.entries(Me.files).map((Pe => {
            let [Be, fe] = Pe;
            return (0, Fe.F)(ee, Ue((0, Qe.z)(Me.name, Be)), fe)
          })) : [], (0, Fe.F)(ee, Be, Me.types), (0, Fe.F)(ee, fe, ie(Me))]
        }));
      await Promise.all([(0, Fe.F)(ee, "node_modules/@bloxd/index.d.ts", Be.default), (0, Fe.F)(ee, "node_modules/@bloxd/globals.d.ts", Ee.c), (0, Fe.F)(ee, "node_modules/@bloxd/lib.d.ts", fe.c), (0, Fe.F)(ee, "node_modules/@bloxd/package.json", ge), (0, Fe.F)(ee, "tsconfig.json", Oe(Me)), ...ke]), await Promise.all(Object.values(Ne.e).map((Me => me(ee, Me, Pe.has(Me.name)))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);