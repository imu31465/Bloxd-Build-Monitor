export const id = 375;
export const ids = [375];
export const modules = {
  56135: (UU, jU, eU) => {
    eU.d(jU, {
      ensureLocalBloxdTypes: () => zU
    });
    var nU = eU(7931),
      FU = eU(55825),
      OU = eU(55821),
      pU = eU(42601),
      KU = eU(42618),
      TU = eU(42628);
    const wU = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function qU(UU) {
      return UU.replace(/^\//, "")
    }

    function uU(UU) {
      return qU((0, KU.t)(UU.name, "")).replace(/\/$/, "")
    }

    function AU(UU) {
      return UU.typesVfsPath.slice(UU.typesVfsPath.lastIndexOf("/") + 1)
    }

    function lU(UU) {
      return JSON.stringify({
        name: UU.specifier,
        types: AU(UU)
      }, null, "\t") + "\n"
    }
    async function JU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const eU = [];
      for await (const [nU, FU] of UU.entries()) {
        const UU = jU ? `${jU}/${nU}` : nU;
        "directory" !== FU.kind ? eU.push(UU) : eU.push(...await JU(FU, UU))
      }
      return eU
    }
    async function WU(UU, jU, eU) {
      const nU = uU(jU),
        FU = await (0, TU.n)(UU, nU);
      if (!FU) return;
      const OU = new Set([AU(jU), "package.json"]);
      if (eU)
        for (const TU of Object.keys(jU.files)) OU.add(TU);
      const pU = await JU(FU),
        KU = new Set;
      for (const uU of pU) {
        if (OU.has(uU)) continue;
        await (0, TU.E)(UU, `${nU}/${uU}`);
        const jU = uU.split("/");
        for (let UU = 1; UU < jU.length; UU++) KU.add(jU.slice(0, UU).join("/"))
      }
      const wU = [...KU].sort(((UU, jU) => jU.split("/").length - UU.split("/").length));
      for (const uU of wU) try {
        await (0, TU.E)(UU, `${nU}/${uU}`)
      } catch (qU) {
        if (qU instanceof DOMException && "InvalidModificationError" === qU.name) continue;
        throw qU
      }
    }

    function aU(UU) {
      const jU = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const nU of Object.values(pU.d)) jU[nU.specifier] = [`.${nU.typesVfsPath}`];
      const eU = [];
      for (const nU of UU)
        for (const UU of Object.keys(nU.files)) eU.push(qU((0, KU.t)(nU.name, UU)));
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
          paths: jU
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...eU]
      }, null, "\t") + "\n"
    }
    async function zU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const eU = new Set(jU.map((UU => UU.name))),
        AU = Object.values(pU.d).flatMap((jU => {
          const nU = qU(jU.typesVfsPath),
            FU = `${uU(jU)}/package.json`;
          return [...eU.has(jU.name) ? Object.entries(jU.files).map((eU => {
            let [nU, FU] = eU;
            return (0, TU.M)(UU, qU((0, KU.t)(jU.name, nU)), FU)
          })) : [], (0, TU.M)(UU, nU, jU.types), (0, TU.M)(UU, FU, lU(jU))]
        }));
      await Promise.all([(0, TU.M)(UU, "node_modules/@bloxd/index.d.ts", nU.default), (0, TU.M)(UU, "node_modules/@bloxd/globals.d.ts", OU.e), (0, TU.M)(UU, "node_modules/@bloxd/lib.d.ts", FU.e), (0, TU.M)(UU, "node_modules/@bloxd/package.json", wU), (0, TU.M)(UU, "tsconfig.json", aU(jU)), ...AU]), await Promise.all(Object.values(pU.d).map((jU => WU(UU, jU, eU.has(jU.name)))))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);