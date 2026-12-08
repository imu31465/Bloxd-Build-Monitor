export const id = 665;
export const ids = [665];
export const modules = {
  57563: (PP, JP, RP) => {
    RP.d(JP, {
      ensureLocalBloxdTypes: () => xP
    });
    var AP = RP(6815),
      fP = RP(57292),
      sP = RP(57287),
      SP = RP(40704),
      GP = RP(40716),
      lP = RP(40725);
    const wP = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function IP(PP) {
      return PP.replace(/^\//, "")
    }

    function gP(PP) {
      return IP((0, GP.s)(PP.name, "")).replace(/\/$/, "")
    }

    function jP(PP) {
      return PP.typesVfsPath.slice(PP.typesVfsPath.lastIndexOf("/") + 1)
    }

    function vP(PP) {
      return JSON.stringify({
        name: PP.specifier,
        types: jP(PP)
      }, null, "\t") + "\n"
    }
    async function yP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const RP = [];
      for await (const [AP, fP] of PP.entries()) {
        const PP = JP ? `${JP}/${AP}` : AP;
        "directory" !== fP.kind ? RP.push(PP) : RP.push(...await yP(fP, PP))
      }
      return RP
    }
    async function zP(PP, JP, RP) {
      const AP = gP(JP),
        fP = await (0, lP.i)(PP, AP);
      if (!fP) return;
      const sP = new Set([jP(JP), "package.json"]);
      if (RP)
        for (const lP of Object.keys(JP.files)) sP.add(lP);
      const SP = await yP(fP),
        GP = new Set;
      for (const gP of SP) {
        if (sP.has(gP)) continue;
        await (0, lP.w)(PP, `${AP}/${gP}`);
        const JP = gP.split("/");
        for (let PP = 1; PP < JP.length; PP++) GP.add(JP.slice(0, PP).join("/"))
      }
      const wP = [...GP].sort(((PP, JP) => JP.split("/").length - PP.split("/").length));
      for (const gP of wP) try {
        await (0, lP.w)(PP, `${AP}/${gP}`)
      } catch (IP) {
        if (IP instanceof DOMException && "InvalidModificationError" === IP.name) continue;
        throw IP
      }
    }

    function pP(PP) {
      const JP = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const AP of Object.values(SP.e)) JP[AP.specifier] = [`.${AP.typesVfsPath}`];
      const RP = [];
      for (const AP of PP)
        for (const PP of Object.keys(AP.files)) RP.push(IP((0, GP.s)(AP.name, PP)));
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
          paths: JP
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...RP]
      }, null, "\t") + "\n"
    }
    async function xP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const RP = new Set(JP.map((PP => PP.name))),
        jP = Object.values(SP.e).flatMap((JP => {
          const AP = IP(JP.typesVfsPath),
            fP = `${gP(JP)}/package.json`;
          return [...RP.has(JP.name) ? Object.entries(JP.files).map((RP => {
            let [AP, fP] = RP;
            return (0, lP.G)(PP, IP((0, GP.s)(JP.name, AP)), fP)
          })) : [], (0, lP.G)(PP, AP, JP.types), (0, lP.G)(PP, fP, vP(JP))]
        }));
      await Promise.all([(0, lP.G)(PP, "node_modules/@bloxd/index.d.ts", AP.default), (0, lP.G)(PP, "node_modules/@bloxd/globals.d.ts", sP.b), (0, lP.G)(PP, "node_modules/@bloxd/lib.d.ts", fP.b), (0, lP.G)(PP, "node_modules/@bloxd/package.json", wP), (0, lP.G)(PP, "tsconfig.json", pP(JP)), ...jP]), await Promise.all(Object.values(SP.e).map((JP => zP(PP, JP, RP.has(JP.name)))))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);