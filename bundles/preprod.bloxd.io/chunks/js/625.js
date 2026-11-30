export const id = 625;
export const ids = [625];
export const modules = {
  54354: (CC, DC, lC) => {
    lC.d(DC, {
      ensureLocalBloxdTypes: () => iC
    });
    var oC = lC(5894),
      aC = lC(54258),
      PC = lC(54250),
      AC = lC(38897),
      KC = lC(38913),
      LC = lC(38928);
    const vC = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function bC(CC) {
      return CC.replace(/^\//, "")
    }

    function cC(CC) {
      return bC((0, KC.t)(CC.name, "")).replace(/\/$/, "")
    }

    function hC(CC) {
      return CC.typesVfsPath.slice(CC.typesVfsPath.lastIndexOf("/") + 1)
    }

    function kC(CC) {
      return JSON.stringify({
        name: CC.specifier,
        types: hC(CC)
      }, null, "\t") + "\n"
    }
    async function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const lC = [];
      for await (const [oC, aC] of CC.entries()) {
        const CC = DC ? `${DC}/${oC}` : oC;
        "directory" !== aC.kind ? lC.push(CC) : lC.push(...await QC(aC, CC))
      }
      return lC
    }
    async function rC(CC, DC, lC) {
      const oC = cC(DC),
        aC = await (0, LC.j)(CC, oC);
      if (!aC) return;
      const PC = new Set([hC(DC), "package.json"]);
      if (lC)
        for (const LC of Object.keys(DC.files)) PC.add(LC);
      const AC = await QC(aC),
        KC = new Set;
      for (const cC of AC) {
        if (PC.has(cC)) continue;
        await (0, LC.z)(CC, `${oC}/${cC}`);
        const DC = cC.split("/");
        for (let CC = 1; CC < DC.length; CC++) KC.add(DC.slice(0, CC).join("/"))
      }
      const vC = [...KC].sort(((CC, DC) => DC.split("/").length - CC.split("/").length));
      for (const cC of vC) try {
        await (0, LC.z)(CC, `${oC}/${cC}`)
      } catch (bC) {
        if (bC instanceof DOMException && "InvalidModificationError" === bC.name) continue;
        throw bC
      }
    }

    function yC(CC) {
      const DC = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const oC of Object.values(AC.g)) DC[oC.specifier] = [`.${oC.typesVfsPath}`];
      const lC = [];
      for (const oC of CC)
        for (const CC of Object.keys(oC.files)) lC.push(bC((0, KC.t)(oC.name, CC)));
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
          paths: DC
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...lC]
      }, null, "\t") + "\n"
    }
    async function iC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const lC = new Set(DC.map((CC => CC.name))),
        hC = Object.values(AC.g).flatMap((DC => {
          const oC = bC(DC.typesVfsPath),
            aC = `${cC(DC)}/package.json`;
          return [...lC.has(DC.name) ? Object.entries(DC.files).map((lC => {
            let [oC, aC] = lC;
            return (0, LC.H)(CC, bC((0, KC.t)(DC.name, oC)), aC)
          })) : [], (0, LC.H)(CC, oC, DC.types), (0, LC.H)(CC, aC, kC(DC))]
        }));
      await Promise.all([(0, LC.H)(CC, "node_modules/@bloxd/index.d.ts", oC.default), (0, LC.H)(CC, "node_modules/@bloxd/globals.d.ts", PC.b), (0, LC.H)(CC, "node_modules/@bloxd/lib.d.ts", aC.b), (0, LC.H)(CC, "node_modules/@bloxd/package.json", vC), (0, LC.H)(CC, "tsconfig.json", yC(DC)), ...hC]), await Promise.all(Object.values(AC.g).map((DC => rC(CC, DC, lC.has(DC.name)))))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);