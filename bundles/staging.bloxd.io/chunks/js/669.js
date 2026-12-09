export const id = 669;
export const ids = [669];
export const modules = {
  57680: (tt, pt, ht) => {
    ht.d(pt, {
      ensureLocalBloxdTypes: () => it
    });
    var Lt = ht(7116),
      Rt = ht(57409),
      At = ht(57402),
      bt = ht(40959),
      Ut = ht(40971),
      Gt = ht(40987);
    const et = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function kt(tt) {
      return tt.replace(/^\//, "")
    }

    function mt(tt) {
      return kt((0, Ut.q)(tt.name, "")).replace(/\/$/, "")
    }

    function Tt(tt) {
      return tt.typesVfsPath.slice(tt.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Ot(tt) {
      return JSON.stringify({
        name: tt.specifier,
        types: Tt(tt)
      }, null, "\t") + "\n"
    }
    async function rt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const ht = [];
      for await (const [Lt, Rt] of tt.entries()) {
        const tt = pt ? `${pt}/${Lt}` : Lt;
        "directory" !== Rt.kind ? ht.push(tt) : ht.push(...await rt(Rt, tt))
      }
      return ht
    }
    async function ft(tt, pt, ht) {
      const Lt = mt(pt),
        Rt = await (0, Gt.g)(tt, Lt);
      if (!Rt) return;
      const At = new Set([Tt(pt), "package.json"]);
      if (ht)
        for (const Gt of Object.keys(pt.files)) At.add(Gt);
      const bt = await rt(Rt),
        Ut = new Set;
      for (const mt of bt) {
        if (At.has(mt)) continue;
        await (0, Gt.w)(tt, `${Lt}/${mt}`);
        const pt = mt.split("/");
        for (let tt = 1; tt < pt.length; tt++) Ut.add(pt.slice(0, tt).join("/"))
      }
      const et = [...Ut].sort(((tt, pt) => pt.split("/").length - tt.split("/").length));
      for (const mt of et) try {
        await (0, Gt.w)(tt, `${Lt}/${mt}`)
      } catch (kt) {
        if (kt instanceof DOMException && "InvalidModificationError" === kt.name) continue;
        throw kt
      }
    }

    function Kt(tt) {
      const pt = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Lt of Object.values(bt.c)) pt[Lt.specifier] = [`.${Lt.typesVfsPath}`];
      const ht = [];
      for (const Lt of tt)
        for (const tt of Object.keys(Lt.files)) ht.push(kt((0, Ut.q)(Lt.name, tt)));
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
          paths: pt
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...ht]
      }, null, "\t") + "\n"
    }
    async function it(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const ht = new Set(pt.map((tt => tt.name))),
        Tt = Object.values(bt.c).flatMap((pt => {
          const Lt = kt(pt.typesVfsPath),
            Rt = `${mt(pt)}/package.json`;
          return [...ht.has(pt.name) ? Object.entries(pt.files).map((ht => {
            let [Lt, Rt] = ht;
            return (0, Gt.F)(tt, kt((0, Ut.q)(pt.name, Lt)), Rt)
          })) : [], (0, Gt.F)(tt, Lt, pt.types), (0, Gt.F)(tt, Rt, Ot(pt))]
        }));
      await Promise.all([(0, Gt.F)(tt, "node_modules/@bloxd/index.d.ts", Lt.default), (0, Gt.F)(tt, "node_modules/@bloxd/globals.d.ts", At.e), (0, Gt.F)(tt, "node_modules/@bloxd/lib.d.ts", Rt.b), (0, Gt.F)(tt, "node_modules/@bloxd/package.json", et), (0, Gt.F)(tt, "tsconfig.json", Kt(pt)), ...Tt]), await Promise.all(Object.values(bt.c).map((pt => ft(tt, pt, ht.has(pt.name)))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);