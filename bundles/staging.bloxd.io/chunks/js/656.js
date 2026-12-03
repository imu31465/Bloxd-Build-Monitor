export const id = 656;
export const ids = [656];
export const modules = {
  56595: (UU, uU, FU) => {
    FU.d(uU, {
      ensureLocalBloxdTypes: () => bU
    });
    var tU = FU(6402),
      aU = FU(56316),
      gU = FU(56312),
      pU = FU(40140),
      nU = FU(40149),
      NU = FU(40156);
    const dU = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function AU(UU) {
      return UU.replace(/^\//, "")
    }

    function oU(UU) {
      return AU((0, nU.s)(UU.name, "")).replace(/\/$/, "")
    }

    function WU(UU) {
      return UU.typesVfsPath.slice(UU.typesVfsPath.lastIndexOf("/") + 1)
    }

    function KU(UU) {
      return JSON.stringify({
        name: UU.specifier,
        types: WU(UU)
      }, null, "\t") + "\n"
    }
    async function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const FU = [];
      for await (const [tU, aU] of UU.entries()) {
        const UU = uU ? `${uU}/${tU}` : tU;
        "directory" !== aU.kind ? FU.push(UU) : FU.push(...await xU(aU, UU))
      }
      return FU
    }
    async function LU(UU, uU, FU) {
      const tU = oU(uU),
        aU = await (0, NU.m)(UU, tU);
      if (!aU) return;
      const gU = new Set([WU(uU), "package.json"]);
      if (FU)
        for (const NU of Object.keys(uU.files)) gU.add(NU);
      const pU = await xU(aU),
        nU = new Set;
      for (const oU of pU) {
        if (gU.has(oU)) continue;
        await (0, NU.G)(UU, `${tU}/${oU}`);
        const uU = oU.split("/");
        for (let UU = 1; UU < uU.length; UU++) nU.add(uU.slice(0, UU).join("/"))
      }
      const dU = [...nU].sort(((UU, uU) => uU.split("/").length - UU.split("/").length));
      for (const oU of dU) try {
        await (0, NU.G)(UU, `${tU}/${oU}`)
      } catch (AU) {
        if (AU instanceof DOMException && "InvalidModificationError" === AU.name) continue;
        throw AU
      }
    }

    function eU(UU) {
      const uU = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const tU of Object.values(pU.f)) uU[tU.specifier] = [`.${tU.typesVfsPath}`];
      const FU = [];
      for (const tU of UU)
        for (const UU of Object.keys(tU.files)) FU.push(AU((0, nU.s)(tU.name, UU)));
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
          paths: uU
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...FU]
      }, null, "\t") + "\n"
    }
    async function bU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const FU = new Set(uU.map((UU => UU.name))),
        WU = Object.values(pU.f).flatMap((uU => {
          const tU = AU(uU.typesVfsPath),
            aU = `${oU(uU)}/package.json`;
          return [...FU.has(uU.name) ? Object.entries(uU.files).map((FU => {
            let [tU, aU] = FU;
            return (0, NU.O)(UU, AU((0, nU.s)(uU.name, tU)), aU)
          })) : [], (0, NU.O)(UU, tU, uU.types), (0, NU.O)(UU, aU, KU(uU))]
        }));
      await Promise.all([(0, NU.O)(UU, "node_modules/@bloxd/index.d.ts", tU.default), (0, NU.O)(UU, "node_modules/@bloxd/globals.d.ts", gU.e), (0, NU.O)(UU, "node_modules/@bloxd/lib.d.ts", aU.d), (0, NU.O)(UU, "node_modules/@bloxd/package.json", dU), (0, NU.O)(UU, "tsconfig.json", eU(uU)), ...WU]), await Promise.all(Object.values(pU.f).map((uU => LU(UU, uU, FU.has(uU.name)))))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);