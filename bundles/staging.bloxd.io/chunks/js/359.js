export const id = 359;
export const ids = [359];
export const modules = {
  54818: (OO, yO, EO) => {
    EO.d(yO, {
      ensureLocalBloxdTypes: () => DO
    });
    var kO = EO(7233),
      LO = EO(54513),
      zO = EO(54508),
      nO = EO(41539),
      dO = EO(41551),
      BO = EO(41564);
    const HO = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function QO(OO) {
      return OO.replace(/^\//, "")
    }

    function hO(OO) {
      return QO((0, dO.t)(OO.name, "")).replace(/\/$/, "")
    }

    function VO(OO) {
      return OO.typesVfsPath.slice(OO.typesVfsPath.lastIndexOf("/") + 1)
    }

    function tO(OO) {
      return JSON.stringify({
        name: OO.specifier,
        types: VO(OO)
      }, null, "\t") + "\n"
    }
    async function gO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const EO = [];
      for await (const [kO, LO] of OO.entries()) {
        const OO = yO ? `${yO}/${kO}` : kO;
        "directory" !== LO.kind ? EO.push(OO) : EO.push(...await gO(LO, OO))
      }
      return EO
    }
    async function wO(OO, yO, EO) {
      const kO = hO(yO),
        LO = await (0, BO.n)(OO, kO);
      if (!LO) return;
      const zO = new Set([VO(yO), "package.json"]);
      if (EO)
        for (const BO of Object.keys(yO.files)) zO.add(BO);
      const nO = await gO(LO),
        dO = new Set;
      for (const hO of nO) {
        if (zO.has(hO)) continue;
        await (0, BO.E)(OO, `${kO}/${hO}`);
        const yO = hO.split("/");
        for (let OO = 1; OO < yO.length; OO++) dO.add(yO.slice(0, OO).join("/"))
      }
      const HO = [...dO].sort(((OO, yO) => yO.split("/").length - OO.split("/").length));
      for (const hO of HO) try {
        await (0, BO.E)(OO, `${kO}/${hO}`)
      } catch (QO) {
        if (QO instanceof DOMException && "InvalidModificationError" === QO.name) continue;
        throw QO
      }
    }

    function bO(OO) {
      const yO = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const kO of Object.values(nO.h)) yO[kO.specifier] = [`.${kO.typesVfsPath}`];
      const EO = [];
      for (const kO of OO)
        for (const OO of Object.keys(kO.files)) EO.push(QO((0, dO.t)(kO.name, OO)));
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
          paths: yO
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...EO]
      }, null, "\t") + "\n"
    }
    async function DO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const EO = new Set(yO.map((OO => OO.name))),
        VO = Object.values(nO.h).flatMap((yO => {
          const kO = QO(yO.typesVfsPath),
            LO = `${hO(yO)}/package.json`;
          return [...EO.has(yO.name) ? Object.entries(yO.files).map((EO => {
            let [kO, LO] = EO;
            return (0, BO.J)(OO, QO((0, dO.t)(yO.name, kO)), LO)
          })) : [], (0, BO.J)(OO, kO, yO.types), (0, BO.J)(OO, LO, tO(yO))]
        }));
      await Promise.all([(0, BO.J)(OO, "node_modules/@bloxd/index.d.ts", kO.default), (0, BO.J)(OO, "node_modules/@bloxd/globals.d.ts", zO.e), (0, BO.J)(OO, "node_modules/@bloxd/lib.d.ts", LO.d), (0, BO.J)(OO, "node_modules/@bloxd/package.json", HO), (0, BO.J)(OO, "tsconfig.json", bO(yO)), ...VO]), await Promise.all(Object.values(nO.h).map((yO => wO(OO, yO, EO.has(yO.name)))))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);