export const id = 621;
export const ids = [621];
export const modules = {
  53871: (tt, jt, bt) => {
    bt.d(jt, {
      ensureLocalBloxdTypes: () => rt
    });
    var dt = bt(5562),
      qt = bt(53788),
      Kt = bt(53780),
      Wt = bt(38303),
      Dt = bt(38311),
      Qt = bt(38328);
    const Ct = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Jt(tt) {
      return tt.replace(/^\//, "")
    }

    function Vt(tt) {
      return Jt((0, Dt.s)(tt.name, "")).replace(/\/$/, "")
    }

    function pt(tt) {
      return tt.typesVfsPath.slice(tt.typesVfsPath.lastIndexOf("/") + 1)
    }

    function It(tt) {
      return JSON.stringify({
        name: tt.specifier,
        types: pt(tt)
      }, null, "\t") + "\n"
    }
    async function Tt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const bt = [];
      for await (const [dt, qt] of tt.entries()) {
        const tt = jt ? `${jt}/${dt}` : dt;
        "directory" !== qt.kind ? bt.push(tt) : bt.push(...await Tt(qt, tt))
      }
      return bt
    }
    async function nt(tt, jt, bt) {
      const dt = Vt(jt),
        qt = await (0, Qt.k)(tt, dt);
      if (!qt) return;
      const Kt = new Set([pt(jt), "package.json"]);
      if (bt)
        for (const Qt of Object.keys(jt.files)) Kt.add(Qt);
      const Wt = await Tt(qt),
        Dt = new Set;
      for (const Vt of Wt) {
        if (Kt.has(Vt)) continue;
        await (0, Qt.I)(tt, `${dt}/${Vt}`);
        const jt = Vt.split("/");
        for (let tt = 1; tt < jt.length; tt++) Dt.add(jt.slice(0, tt).join("/"))
      }
      const Ct = [...Dt].sort(((tt, jt) => jt.split("/").length - tt.split("/").length));
      for (const Vt of Ct) try {
        await (0, Qt.I)(tt, `${dt}/${Vt}`)
      } catch (Jt) {
        if (Jt instanceof DOMException && "InvalidModificationError" === Jt.name) continue;
        throw Jt
      }
    }

    function ot(tt) {
      const jt = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const dt of Object.values(Wt.c)) jt[dt.specifier] = [`.${dt.typesVfsPath}`];
      const bt = [];
      for (const dt of tt)
        for (const tt of Object.keys(dt.files)) bt.push(Jt((0, Dt.s)(dt.name, tt)));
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
          paths: jt
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...bt]
      }, null, "\t") + "\n"
    }
    async function rt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const bt = new Set(jt.map((tt => tt.name))),
        pt = Object.values(Wt.c).flatMap((jt => {
          const dt = Jt(jt.typesVfsPath),
            qt = `${Vt(jt)}/package.json`;
          return [...bt.has(jt.name) ? Object.entries(jt.files).map((bt => {
            let [dt, qt] = bt;
            return (0, Qt.Q)(tt, Jt((0, Dt.s)(jt.name, dt)), qt)
          })) : [], (0, Qt.Q)(tt, dt, jt.types), (0, Qt.Q)(tt, qt, It(jt))]
        }));
      await Promise.all([(0, Qt.Q)(tt, "node_modules/@bloxd/index.d.ts", dt.default), (0, Qt.Q)(tt, "node_modules/@bloxd/globals.d.ts", Kt.c), (0, Qt.Q)(tt, "node_modules/@bloxd/lib.d.ts", qt.c), (0, Qt.Q)(tt, "node_modules/@bloxd/package.json", Ct), (0, Qt.Q)(tt, "tsconfig.json", ot(jt)), ...pt]), await Promise.all(Object.values(Wt.c).map((jt => nt(tt, jt, bt.has(jt.name)))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);