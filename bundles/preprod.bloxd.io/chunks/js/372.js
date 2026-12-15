export const id = 372;
export const ids = [372];
export const modules = {
  55819: (DD, JD, FD) => {
    FD.d(JD, {
      ensureLocalBloxdTypes: () => GD
    });
    var kD = FD(7511),
      sD = FD(55524),
      UD = FD(55517),
      xD = FD(42277),
      dD = FD(42287),
      uD = FD(42301);
    const pD = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function zD(DD) {
      return DD.replace(/^\//, "")
    }

    function jD(DD) {
      return zD((0, dD.x)(DD.name, "")).replace(/\/$/, "")
    }

    function tD(DD) {
      return DD.typesVfsPath.slice(DD.typesVfsPath.lastIndexOf("/") + 1)
    }

    function eD(DD) {
      return JSON.stringify({
        name: DD.specifier,
        types: tD(DD)
      }, null, "\t") + "\n"
    }
    async function yD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const FD = [];
      for await (const [kD, sD] of DD.entries()) {
        const DD = JD ? `${JD}/${kD}` : kD;
        "directory" !== sD.kind ? FD.push(DD) : FD.push(...await yD(sD, DD))
      }
      return FD
    }
    async function hD(DD, JD, FD) {
      const kD = jD(JD),
        sD = await (0, uD.j)(DD, kD);
      if (!sD) return;
      const UD = new Set([tD(JD), "package.json"]);
      if (FD)
        for (const uD of Object.keys(JD.files)) UD.add(uD);
      const xD = await yD(sD),
        dD = new Set;
      for (const jD of xD) {
        if (UD.has(jD)) continue;
        await (0, uD.D)(DD, `${kD}/${jD}`);
        const JD = jD.split("/");
        for (let DD = 1; DD < JD.length; DD++) dD.add(JD.slice(0, DD).join("/"))
      }
      const pD = [...dD].sort(((DD, JD) => JD.split("/").length - DD.split("/").length));
      for (const jD of pD) try {
        await (0, uD.D)(DD, `${kD}/${jD}`)
      } catch (zD) {
        if (zD instanceof DOMException && "InvalidModificationError" === zD.name) continue;
        throw zD
      }
    }

    function rD(DD) {
      const JD = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const kD of Object.values(xD.g)) JD[kD.specifier] = [`.${kD.typesVfsPath}`];
      const FD = [];
      for (const kD of DD)
        for (const DD of Object.keys(kD.files)) FD.push(zD((0, dD.x)(kD.name, DD)));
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
          paths: JD
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...FD]
      }, null, "\t") + "\n"
    }
    async function GD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const FD = new Set(JD.map((DD => DD.name))),
        tD = Object.values(xD.g).flatMap((JD => {
          const kD = zD(JD.typesVfsPath),
            sD = `${jD(JD)}/package.json`;
          return [...FD.has(JD.name) ? Object.entries(JD.files).map((FD => {
            let [kD, sD] = FD;
            return (0, uD.I)(DD, zD((0, dD.x)(JD.name, kD)), sD)
          })) : [], (0, uD.I)(DD, kD, JD.types), (0, uD.I)(DD, sD, eD(JD))]
        }));
      await Promise.all([(0, uD.I)(DD, "node_modules/@bloxd/index.d.ts", kD.default), (0, uD.I)(DD, "node_modules/@bloxd/globals.d.ts", UD.c), (0, uD.I)(DD, "node_modules/@bloxd/lib.d.ts", sD.e), (0, uD.I)(DD, "node_modules/@bloxd/package.json", pD), (0, uD.I)(DD, "tsconfig.json", rD(JD)), ...tD]), await Promise.all(Object.values(xD.g).map((JD => hD(DD, JD, FD.has(JD.name)))))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);