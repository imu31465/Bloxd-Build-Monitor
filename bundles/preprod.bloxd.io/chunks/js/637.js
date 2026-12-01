export const id = 637;
export const ids = [637];
export const modules = {
  54915: (FF, jF, pF) => {
    pF.d(jF, {
      ensureLocalBloxdTypes: () => yF
    });
    var HF = pF(6037),
      oF = pF(54792),
      vF = pF(54787),
      WF = pF(39148),
      tF = pF(39161),
      KF = pF(39177);
    const zF = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function CF(FF) {
      return FF.replace(/^\//, "")
    }

    function qF(FF) {
      return CF((0, tF.u)(FF.name, "")).replace(/\/$/, "")
    }

    function gF(FF) {
      return FF.typesVfsPath.slice(FF.typesVfsPath.lastIndexOf("/") + 1)
    }

    function iF(FF) {
      return JSON.stringify({
        name: FF.specifier,
        types: gF(FF)
      }, null, "\t") + "\n"
    }
    async function lF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const pF = [];
      for await (const [HF, oF] of FF.entries()) {
        const FF = jF ? `${jF}/${HF}` : HF;
        "directory" !== oF.kind ? pF.push(FF) : pF.push(...await lF(oF, FF))
      }
      return pF
    }
    async function sF(FF, jF, pF) {
      const HF = qF(jF),
        oF = await (0, KF.g)(FF, HF);
      if (!oF) return;
      const vF = new Set([gF(jF), "package.json"]);
      if (pF)
        for (const KF of Object.keys(jF.files)) vF.add(KF);
      const WF = await lF(oF),
        tF = new Set;
      for (const qF of WF) {
        if (vF.has(qF)) continue;
        await (0, KF.z)(FF, `${HF}/${qF}`);
        const jF = qF.split("/");
        for (let FF = 1; FF < jF.length; FF++) tF.add(jF.slice(0, FF).join("/"))
      }
      const zF = [...tF].sort(((FF, jF) => jF.split("/").length - FF.split("/").length));
      for (const qF of zF) try {
        await (0, KF.z)(FF, `${HF}/${qF}`)
      } catch (CF) {
        if (CF instanceof DOMException && "InvalidModificationError" === CF.name) continue;
        throw CF
      }
    }

    function ZF(FF) {
      const jF = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const HF of Object.values(WF.e)) jF[HF.specifier] = [`.${HF.typesVfsPath}`];
      const pF = [];
      for (const HF of FF)
        for (const FF of Object.keys(HF.files)) pF.push(CF((0, tF.u)(HF.name, FF)));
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
          paths: jF
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...pF]
      }, null, "\t") + "\n"
    }
    async function yF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const pF = new Set(jF.map((FF => FF.name))),
        gF = Object.values(WF.e).flatMap((jF => {
          const HF = CF(jF.typesVfsPath),
            oF = `${qF(jF)}/package.json`;
          return [...pF.has(jF.name) ? Object.entries(jF.files).map((pF => {
            let [HF, oF] = pF;
            return (0, KF.L)(FF, CF((0, tF.u)(jF.name, HF)), oF)
          })) : [], (0, KF.L)(FF, HF, jF.types), (0, KF.L)(FF, oF, iF(jF))]
        }));
      await Promise.all([(0, KF.L)(FF, "node_modules/@bloxd/index.d.ts", HF.default), (0, KF.L)(FF, "node_modules/@bloxd/globals.d.ts", vF.e), (0, KF.L)(FF, "node_modules/@bloxd/lib.d.ts", oF.b), (0, KF.L)(FF, "node_modules/@bloxd/package.json", zF), (0, KF.L)(FF, "tsconfig.json", ZF(jF)), ...gF]), await Promise.all(Object.values(WF.e).map((jF => sF(FF, jF, pF.has(jF.name)))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);