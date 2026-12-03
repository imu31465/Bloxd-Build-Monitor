export const id = 656;
export const ids = [656];
export const modules = {
  56408: (II, RI, sI) => {
    sI.d(RI, {
      ensureLocalBloxdTypes: () => wI
    });
    var WI = sI(6401),
      QI = sI(56124),
      TI = sI(56121),
      eI = sI(39969),
      gI = sI(39984),
      MI = sI(39991);
    const OI = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function lI(II) {
      return II.replace(/^\//, "")
    }

    function AI(II) {
      return lI((0, gI.r)(II.name, "")).replace(/\/$/, "")
    }

    function cI(II) {
      return II.typesVfsPath.slice(II.typesVfsPath.lastIndexOf("/") + 1)
    }

    function zI(II) {
      return JSON.stringify({
        name: II.specifier,
        types: cI(II)
      }, null, "\t") + "\n"
    }
    async function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const sI = [];
      for await (const [WI, QI] of II.entries()) {
        const II = RI ? `${RI}/${WI}` : WI;
        "directory" !== QI.kind ? sI.push(II) : sI.push(...await JI(QI, II))
      }
      return sI
    }
    async function qI(II, RI, sI) {
      const WI = AI(RI),
        QI = await (0, MI.m)(II, WI);
      if (!QI) return;
      const TI = new Set([cI(RI), "package.json"]);
      if (sI)
        for (const MI of Object.keys(RI.files)) TI.add(MI);
      const eI = await JI(QI),
        gI = new Set;
      for (const AI of eI) {
        if (TI.has(AI)) continue;
        await (0, MI.E)(II, `${WI}/${AI}`);
        const RI = AI.split("/");
        for (let II = 1; II < RI.length; II++) gI.add(RI.slice(0, II).join("/"))
      }
      const OI = [...gI].sort(((II, RI) => RI.split("/").length - II.split("/").length));
      for (const AI of OI) try {
        await (0, MI.E)(II, `${WI}/${AI}`)
      } catch (lI) {
        if (lI instanceof DOMException && "InvalidModificationError" === lI.name) continue;
        throw lI
      }
    }

    function XI(II) {
      const RI = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const WI of Object.values(eI.f)) RI[WI.specifier] = [`.${WI.typesVfsPath}`];
      const sI = [];
      for (const WI of II)
        for (const II of Object.keys(WI.files)) sI.push(lI((0, gI.r)(WI.name, II)));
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
          paths: RI
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...sI]
      }, null, "\t") + "\n"
    }
    async function wI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const sI = new Set(RI.map((II => II.name))),
        cI = Object.values(eI.f).flatMap((RI => {
          const WI = lI(RI.typesVfsPath),
            QI = `${AI(RI)}/package.json`;
          return [...sI.has(RI.name) ? Object.entries(RI.files).map((sI => {
            let [WI, QI] = sI;
            return (0, MI.I)(II, lI((0, gI.r)(RI.name, WI)), QI)
          })) : [], (0, MI.I)(II, WI, RI.types), (0, MI.I)(II, QI, zI(RI))]
        }));
      await Promise.all([(0, MI.I)(II, "node_modules/@bloxd/index.d.ts", WI.default), (0, MI.I)(II, "node_modules/@bloxd/globals.d.ts", TI.b), (0, MI.I)(II, "node_modules/@bloxd/lib.d.ts", QI.d), (0, MI.I)(II, "node_modules/@bloxd/package.json", OI), (0, MI.I)(II, "tsconfig.json", XI(RI)), ...cI]), await Promise.all(Object.values(eI.f).map((RI => qI(II, RI, sI.has(RI.name)))))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);