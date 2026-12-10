export const id = 331;
export const ids = [331];
export const modules = {
  53613: (rr, Wr, or) => {
    or.d(Wr, {
      ensureLocalBloxdTypes: () => zr
    });
    var mr = or(6953),
      xr = or(53298),
      Vr = or(53296),
      Zr = or(40653),
      dr = or(40667),
      Rr = or(40681);
    const gr = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Xr(rr) {
      return rr.replace(/^\//, "")
    }

    function nr(rr) {
      return Xr((0, dr.x)(rr.name, "")).replace(/\/$/, "")
    }

    function Sr(rr) {
      return rr.typesVfsPath.slice(rr.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Er(rr) {
      return JSON.stringify({
        name: rr.specifier,
        types: Sr(rr)
      }, null, "\t") + "\n"
    }
    async function Br(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const or = [];
      for await (const [mr, xr] of rr.entries()) {
        const rr = Wr ? `${Wr}/${mr}` : mr;
        "directory" !== xr.kind ? or.push(rr) : or.push(...await Br(xr, rr))
      }
      return or
    }
    async function Nr(rr, Wr, or) {
      const mr = nr(Wr),
        xr = await (0, Rr.h)(rr, mr);
      if (!xr) return;
      const Vr = new Set([Sr(Wr), "package.json"]);
      if (or)
        for (const Rr of Object.keys(Wr.files)) Vr.add(Rr);
      const Zr = await Br(xr),
        dr = new Set;
      for (const nr of Zr) {
        if (Vr.has(nr)) continue;
        await (0, Rr.C)(rr, `${mr}/${nr}`);
        const Wr = nr.split("/");
        for (let rr = 1; rr < Wr.length; rr++) dr.add(Wr.slice(0, rr).join("/"))
      }
      const gr = [...dr].sort(((rr, Wr) => Wr.split("/").length - rr.split("/").length));
      for (const nr of gr) try {
        await (0, Rr.C)(rr, `${mr}/${nr}`)
      } catch (Xr) {
        if (Xr instanceof DOMException && "InvalidModificationError" === Xr.name) continue;
        throw Xr
      }
    }

    function Ur(rr) {
      const Wr = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const mr of Object.values(Zr.e)) Wr[mr.specifier] = [`.${mr.typesVfsPath}`];
      const or = [];
      for (const mr of rr)
        for (const rr of Object.keys(mr.files)) or.push(Xr((0, dr.x)(mr.name, rr)));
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
          paths: Wr
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...or]
      }, null, "\t") + "\n"
    }
    async function zr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const or = new Set(Wr.map((rr => rr.name))),
        Sr = Object.values(Zr.e).flatMap((Wr => {
          const mr = Xr(Wr.typesVfsPath),
            xr = `${nr(Wr)}/package.json`;
          return [...or.has(Wr.name) ? Object.entries(Wr.files).map((or => {
            let [mr, xr] = or;
            return (0, Rr.J)(rr, Xr((0, dr.x)(Wr.name, mr)), xr)
          })) : [], (0, Rr.J)(rr, mr, Wr.types), (0, Rr.J)(rr, xr, Er(Wr))]
        }));
      await Promise.all([(0, Rr.J)(rr, "node_modules/@bloxd/index.d.ts", mr.default), (0, Rr.J)(rr, "node_modules/@bloxd/globals.d.ts", Vr.c), (0, Rr.J)(rr, "node_modules/@bloxd/lib.d.ts", xr.b), (0, Rr.J)(rr, "node_modules/@bloxd/package.json", gr), (0, Rr.J)(rr, "tsconfig.json", Ur(Wr)), ...Sr]), await Promise.all(Object.values(Zr.e).map((Wr => Nr(rr, Wr, or.has(Wr.name)))))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);