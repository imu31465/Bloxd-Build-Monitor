export const id = 669;
export const ids = [669];
export const modules = {
  57765: (NN, nN, eN) => {
    eN.d(nN, {
      ensureLocalBloxdTypes: () => hN
    });
    var tN = eN(7179),
      ON = eN(57483),
      VN = eN(57474),
      uN = eN(40998),
      KN = eN(41011),
      HN = eN(41025);
    const FN = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function fN(NN) {
      return NN.replace(/^\//, "")
    }

    function rN(NN) {
      return fN((0, KN.q)(NN.name, "")).replace(/\/$/, "")
    }

    function dN(NN) {
      return NN.typesVfsPath.slice(NN.typesVfsPath.lastIndexOf("/") + 1)
    }

    function LN(NN) {
      return JSON.stringify({
        name: NN.specifier,
        types: dN(NN)
      }, null, "\t") + "\n"
    }
    async function BN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const eN = [];
      for await (const [tN, ON] of NN.entries()) {
        const NN = nN ? `${nN}/${tN}` : tN;
        "directory" !== ON.kind ? eN.push(NN) : eN.push(...await BN(ON, NN))
      }
      return eN
    }
    async function jN(NN, nN, eN) {
      const tN = rN(nN),
        ON = await (0, HN.k)(NN, tN);
      if (!ON) return;
      const VN = new Set([dN(nN), "package.json"]);
      if (eN)
        for (const HN of Object.keys(nN.files)) VN.add(HN);
      const uN = await BN(ON),
        KN = new Set;
      for (const rN of uN) {
        if (VN.has(rN)) continue;
        await (0, HN.z)(NN, `${tN}/${rN}`);
        const nN = rN.split("/");
        for (let NN = 1; NN < nN.length; NN++) KN.add(nN.slice(0, NN).join("/"))
      }
      const FN = [...KN].sort(((NN, nN) => nN.split("/").length - NN.split("/").length));
      for (const rN of FN) try {
        await (0, HN.z)(NN, `${tN}/${rN}`)
      } catch (fN) {
        if (fN instanceof DOMException && "InvalidModificationError" === fN.name) continue;
        throw fN
      }
    }

    function TN(NN) {
      const nN = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const tN of Object.values(uN.f)) nN[tN.specifier] = [`.${tN.typesVfsPath}`];
      const eN = [];
      for (const tN of NN)
        for (const NN of Object.keys(tN.files)) eN.push(fN((0, KN.q)(tN.name, NN)));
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
          paths: nN
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...eN]
      }, null, "\t") + "\n"
    }
    async function hN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const eN = new Set(nN.map((NN => NN.name))),
        dN = Object.values(uN.f).flatMap((nN => {
          const tN = fN(nN.typesVfsPath),
            ON = `${rN(nN)}/package.json`;
          return [...eN.has(nN.name) ? Object.entries(nN.files).map((eN => {
            let [tN, ON] = eN;
            return (0, HN.G)(NN, fN((0, KN.q)(nN.name, tN)), ON)
          })) : [], (0, HN.G)(NN, tN, nN.types), (0, HN.G)(NN, ON, LN(nN))]
        }));
      await Promise.all([(0, HN.G)(NN, "node_modules/@bloxd/index.d.ts", tN.default), (0, HN.G)(NN, "node_modules/@bloxd/globals.d.ts", VN.b), (0, HN.G)(NN, "node_modules/@bloxd/lib.d.ts", ON.c), (0, HN.G)(NN, "node_modules/@bloxd/package.json", FN), (0, HN.G)(NN, "tsconfig.json", TN(nN)), ...dN]), await Promise.all(Object.values(uN.f).map((nN => jN(NN, nN, eN.has(nN.name)))))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);