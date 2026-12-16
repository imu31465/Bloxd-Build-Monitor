export const id = 378;
export const ids = [378];
export const modules = {
  56515: (II, JI, iI) => {
    iI.d(JI, {
      ensureLocalBloxdTypes: () => XI
    });
    var pI = iI(7820),
      rI = iI(56218),
      mI = iI(56212),
      EI = iI(42622),
      gI = iI(42630),
      wI = iI(42644);
    const MI = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function uI(II) {
      return II.replace(/^\//, "")
    }

    function xI(II) {
      return uI((0, gI.u)(II.name, "")).replace(/\/$/, "")
    }

    function kI(II) {
      return II.typesVfsPath.slice(II.typesVfsPath.lastIndexOf("/") + 1)
    }

    function eI(II) {
      return JSON.stringify({
        name: II.specifier,
        types: kI(II)
      }, null, "\t") + "\n"
    }
    async function PI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const iI = [];
      for await (const [pI, rI] of II.entries()) {
        const II = JI ? `${JI}/${pI}` : pI;
        "directory" !== rI.kind ? iI.push(II) : iI.push(...await PI(rI, II))
      }
      return iI
    }
    async function DI(II, JI, iI) {
      const pI = xI(JI),
        rI = await (0, wI.j)(II, pI);
      if (!rI) return;
      const mI = new Set([kI(JI), "package.json"]);
      if (iI)
        for (const wI of Object.keys(JI.files)) mI.add(wI);
      const EI = await PI(rI),
        gI = new Set;
      for (const xI of EI) {
        if (mI.has(xI)) continue;
        await (0, wI.B)(II, `${pI}/${xI}`);
        const JI = xI.split("/");
        for (let II = 1; II < JI.length; II++) gI.add(JI.slice(0, II).join("/"))
      }
      const MI = [...gI].sort(((II, JI) => JI.split("/").length - II.split("/").length));
      for (const xI of MI) try {
        await (0, wI.B)(II, `${pI}/${xI}`)
      } catch (uI) {
        if (uI instanceof DOMException && "InvalidModificationError" === uI.name) continue;
        throw uI
      }
    }

    function LI(II) {
      const JI = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const pI of Object.values(EI.i)) JI[pI.specifier] = [`.${pI.typesVfsPath}`];
      const iI = [];
      for (const pI of II)
        for (const II of Object.keys(pI.files)) iI.push(uI((0, gI.u)(pI.name, II)));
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
          paths: JI
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...iI]
      }, null, "\t") + "\n"
    }
    async function XI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const iI = new Set(JI.map((II => II.name))),
        kI = Object.values(EI.i).flatMap((JI => {
          const pI = uI(JI.typesVfsPath),
            rI = `${xI(JI)}/package.json`;
          return [...iI.has(JI.name) ? Object.entries(JI.files).map((iI => {
            let [pI, rI] = iI;
            return (0, wI.J)(II, uI((0, gI.u)(JI.name, pI)), rI)
          })) : [], (0, wI.J)(II, pI, JI.types), (0, wI.J)(II, rI, eI(JI))]
        }));
      await Promise.all([(0, wI.J)(II, "node_modules/@bloxd/index.d.ts", pI.default), (0, wI.J)(II, "node_modules/@bloxd/globals.d.ts", mI.c), (0, wI.J)(II, "node_modules/@bloxd/lib.d.ts", rI.b), (0, wI.J)(II, "node_modules/@bloxd/package.json", MI), (0, wI.J)(II, "tsconfig.json", LI(JI)), ...kI]), await Promise.all(Object.values(EI.i).map((JI => DI(II, JI, iI.has(JI.name)))))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);