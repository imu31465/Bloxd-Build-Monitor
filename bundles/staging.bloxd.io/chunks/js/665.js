export const id = 665;
export const ids = [665];
export const modules = {
  57332: (ee, Qe, je) => {
    je.d(Qe, {
      ensureLocalBloxdTypes: () => Pe
    });
    var le = je(6807),
      Me = je(57032),
      ae = je(57027),
      Re = je(40630),
      ne = je(40639),
      Ye = je(40645);
    const re = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function oe(ee) {
      return ee.replace(/^\//, "")
    }

    function Ke(ee) {
      return oe((0, ne.w)(ee.name, "")).replace(/\/$/, "")
    }

    function ie(ee) {
      return ee.typesVfsPath.slice(ee.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Ae(ee) {
      return JSON.stringify({
        name: ee.specifier,
        types: ie(ee)
      }, null, "\t") + "\n"
    }
    async function we(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const je = [];
      for await (const [le, Me] of ee.entries()) {
        const ee = Qe ? `${Qe}/${le}` : le;
        "directory" !== Me.kind ? je.push(ee) : je.push(...await we(Me, ee))
      }
      return je
    }
    async function fe(ee, Qe, je) {
      const le = Ke(Qe),
        Me = await (0, Ye.i)(ee, le);
      if (!Me) return;
      const ae = new Set([ie(Qe), "package.json"]);
      if (je)
        for (const Ye of Object.keys(Qe.files)) ae.add(Ye);
      const Re = await we(Me),
        ne = new Set;
      for (const Ke of Re) {
        if (ae.has(Ke)) continue;
        await (0, Ye.B)(ee, `${le}/${Ke}`);
        const Qe = Ke.split("/");
        for (let ee = 1; ee < Qe.length; ee++) ne.add(Qe.slice(0, ee).join("/"))
      }
      const re = [...ne].sort(((ee, Qe) => Qe.split("/").length - ee.split("/").length));
      for (const Ke of re) try {
        await (0, Ye.B)(ee, `${le}/${Ke}`)
      } catch (oe) {
        if (oe instanceof DOMException && "InvalidModificationError" === oe.name) continue;
        throw oe
      }
    }

    function Ne(ee) {
      const Qe = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const le of Object.values(Re.d)) Qe[le.specifier] = [`.${le.typesVfsPath}`];
      const je = [];
      for (const le of ee)
        for (const ee of Object.keys(le.files)) je.push(oe((0, ne.w)(le.name, ee)));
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
          paths: Qe
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...je]
      }, null, "\t") + "\n"
    }
    async function Pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const je = new Set(Qe.map((ee => ee.name))),
        ie = Object.values(Re.d).flatMap((Qe => {
          const le = oe(Qe.typesVfsPath),
            Me = `${Ke(Qe)}/package.json`;
          return [...je.has(Qe.name) ? Object.entries(Qe.files).map((je => {
            let [le, Me] = je;
            return (0, Ye.L)(ee, oe((0, ne.w)(Qe.name, le)), Me)
          })) : [], (0, Ye.L)(ee, le, Qe.types), (0, Ye.L)(ee, Me, Ae(Qe))]
        }));
      await Promise.all([(0, Ye.L)(ee, "node_modules/@bloxd/index.d.ts", le.default), (0, Ye.L)(ee, "node_modules/@bloxd/globals.d.ts", ae.e), (0, Ye.L)(ee, "node_modules/@bloxd/lib.d.ts", Me.c), (0, Ye.L)(ee, "node_modules/@bloxd/package.json", re), (0, Ye.L)(ee, "tsconfig.json", Ne(Qe)), ...ie]), await Promise.all(Object.values(Re.d).map((Qe => fe(ee, Qe, je.has(Qe.name)))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);