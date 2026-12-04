export const id = 655;
export const ids = [655];
export const modules = {
  56343: (FF, cF, IF) => {
    IF.d(cF, {
      ensureLocalBloxdTypes: () => JF
    });
    var KF = IF(6470),
      sF = IF(56027),
      AF = IF(56022),
      uF = IF(39845),
      iF = IF(39854),
      bF = IF(39866);
    const oF = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function rF(FF) {
      return FF.replace(/^\//, "")
    }

    function GF(FF) {
      return rF((0, iF.u)(FF.name, "")).replace(/\/$/, "")
    }

    function kF(FF) {
      return FF.typesVfsPath.slice(FF.typesVfsPath.lastIndexOf("/") + 1)
    }

    function QF(FF) {
      return JSON.stringify({
        name: FF.specifier,
        types: kF(FF)
      }, null, "\t") + "\n"
    }
    async function YF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const IF = [];
      for await (const [KF, sF] of FF.entries()) {
        const FF = cF ? `${cF}/${KF}` : KF;
        "directory" !== sF.kind ? IF.push(FF) : IF.push(...await YF(sF, FF))
      }
      return IF
    }
    async function zF(FF, cF, IF) {
      const KF = GF(cF),
        sF = await (0, bF.i)(FF, KF);
      if (!sF) return;
      const AF = new Set([kF(cF), "package.json"]);
      if (IF)
        for (const bF of Object.keys(cF.files)) AF.add(bF);
      const uF = await YF(sF),
        iF = new Set;
      for (const GF of uF) {
        if (AF.has(GF)) continue;
        await (0, bF.A)(FF, `${KF}/${GF}`);
        const cF = GF.split("/");
        for (let FF = 1; FF < cF.length; FF++) iF.add(cF.slice(0, FF).join("/"))
      }
      const oF = [...iF].sort(((FF, cF) => cF.split("/").length - FF.split("/").length));
      for (const GF of oF) try {
        await (0, bF.A)(FF, `${KF}/${GF}`)
      } catch (rF) {
        if (rF instanceof DOMException && "InvalidModificationError" === rF.name) continue;
        throw rF
      }
    }

    function BF(FF) {
      const cF = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const KF of Object.values(uF.g)) cF[KF.specifier] = [`.${KF.typesVfsPath}`];
      const IF = [];
      for (const KF of FF)
        for (const FF of Object.keys(KF.files)) IF.push(rF((0, iF.u)(KF.name, FF)));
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
          paths: cF
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...IF]
      }, null, "\t") + "\n"
    }
    async function JF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const IF = new Set(cF.map((FF => FF.name))),
        kF = Object.values(uF.g).flatMap((cF => {
          const KF = rF(cF.typesVfsPath),
            sF = `${GF(cF)}/package.json`;
          return [...IF.has(cF.name) ? Object.entries(cF.files).map((IF => {
            let [KF, sF] = IF;
            return (0, bF.H)(FF, rF((0, iF.u)(cF.name, KF)), sF)
          })) : [], (0, bF.H)(FF, KF, cF.types), (0, bF.H)(FF, sF, QF(cF))]
        }));
      await Promise.all([(0, bF.H)(FF, "node_modules/@bloxd/index.d.ts", KF.default), (0, bF.H)(FF, "node_modules/@bloxd/globals.d.ts", AF.b), (0, bF.H)(FF, "node_modules/@bloxd/lib.d.ts", sF.e), (0, bF.H)(FF, "node_modules/@bloxd/package.json", oF), (0, bF.H)(FF, "tsconfig.json", BF(cF)), ...kF]), await Promise.all(Object.values(uF.g).map((cF => zF(FF, cF, IF.has(cF.name)))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);