export const id = 621;
export const ids = [621];
export const modules = {
  54078: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      ensureLocalBloxdTypes: () => pJ
    });
    var eJ = cJ(5652),
      sJ = cJ(53969),
      nJ = cJ(53960),
      WJ = cJ(38320),
      PJ = cJ(38331),
      xJ = cJ(38341);
    const FJ = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function iJ(JJ) {
      return JJ.replace(/^\//, "")
    }

    function hJ(JJ) {
      return iJ((0, PJ.q)(JJ.name, "")).replace(/\/$/, "")
    }

    function SJ(JJ) {
      return JJ.typesVfsPath.slice(JJ.typesVfsPath.lastIndexOf("/") + 1)
    }

    function RJ(JJ) {
      return JSON.stringify({
        name: JJ.specifier,
        types: SJ(JJ)
      }, null, "\t") + "\n"
    }
    async function CJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const cJ = [];
      for await (const [eJ, sJ] of JJ.entries()) {
        const JJ = ZJ ? `${ZJ}/${eJ}` : eJ;
        "directory" !== sJ.kind ? cJ.push(JJ) : cJ.push(...await CJ(sJ, JJ))
      }
      return cJ
    }
    async function tJ(JJ, ZJ, cJ) {
      const eJ = hJ(ZJ),
        sJ = await (0, xJ.j)(JJ, eJ);
      if (!sJ) return;
      const nJ = new Set([SJ(ZJ), "package.json"]);
      if (cJ)
        for (const xJ of Object.keys(ZJ.files)) nJ.add(xJ);
      const WJ = await CJ(sJ),
        PJ = new Set;
      for (const hJ of WJ) {
        if (nJ.has(hJ)) continue;
        await (0, xJ.z)(JJ, `${eJ}/${hJ}`);
        const ZJ = hJ.split("/");
        for (let JJ = 1; JJ < ZJ.length; JJ++) PJ.add(ZJ.slice(0, JJ).join("/"))
      }
      const FJ = [...PJ].sort(((JJ, ZJ) => ZJ.split("/").length - JJ.split("/").length));
      for (const hJ of FJ) try {
        await (0, xJ.z)(JJ, `${eJ}/${hJ}`)
      } catch (iJ) {
        if (iJ instanceof DOMException && "InvalidModificationError" === iJ.name) continue;
        throw iJ
      }
    }

    function gJ(JJ) {
      const ZJ = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const eJ of Object.values(WJ.h)) ZJ[eJ.specifier] = [`.${eJ.typesVfsPath}`];
      const cJ = [];
      for (const eJ of JJ)
        for (const JJ of Object.keys(eJ.files)) cJ.push(iJ((0, PJ.q)(eJ.name, JJ)));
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
          paths: ZJ
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...cJ]
      }, null, "\t") + "\n"
    }
    async function pJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const cJ = new Set(ZJ.map((JJ => JJ.name))),
        SJ = Object.values(WJ.h).flatMap((ZJ => {
          const eJ = iJ(ZJ.typesVfsPath),
            sJ = `${hJ(ZJ)}/package.json`;
          return [...cJ.has(ZJ.name) ? Object.entries(ZJ.files).map((cJ => {
            let [eJ, sJ] = cJ;
            return (0, xJ.H)(JJ, iJ((0, PJ.q)(ZJ.name, eJ)), sJ)
          })) : [], (0, xJ.H)(JJ, eJ, ZJ.types), (0, xJ.H)(JJ, sJ, RJ(ZJ))]
        }));
      await Promise.all([(0, xJ.H)(JJ, "node_modules/@bloxd/index.d.ts", eJ.default), (0, xJ.H)(JJ, "node_modules/@bloxd/globals.d.ts", nJ.d), (0, xJ.H)(JJ, "node_modules/@bloxd/lib.d.ts", sJ.c), (0, xJ.H)(JJ, "node_modules/@bloxd/package.json", FJ), (0, xJ.H)(JJ, "tsconfig.json", gJ(ZJ)), ...SJ]), await Promise.all(Object.values(WJ.h).map((ZJ => tJ(JJ, ZJ, cJ.has(ZJ.name)))))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);