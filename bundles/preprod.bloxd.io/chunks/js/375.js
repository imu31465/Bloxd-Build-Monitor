export const id = 375;
export const ids = [375];
export const modules = {
  55886: (OO, DO, MO) => {
    MO.d(DO, {
      ensureLocalBloxdTypes: () => XO
    });
    var TO = MO(7698),
      SO = MO(55554),
      HO = MO(55551),
      IO = MO(42248),
      uO = MO(42254),
      kO = MO(42260);
    const aO = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function QO(OO) {
      return OO.replace(/^\//, "")
    }

    function LO(OO) {
      return QO((0, uO.t)(OO.name, "")).replace(/\/$/, "")
    }

    function gO(OO) {
      return OO.typesVfsPath.slice(OO.typesVfsPath.lastIndexOf("/") + 1)
    }

    function zO(OO) {
      return JSON.stringify({
        name: OO.specifier,
        types: gO(OO)
      }, null, "\t") + "\n"
    }
    async function EO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const MO = [];
      for await (const [TO, SO] of OO.entries()) {
        const OO = DO ? `${DO}/${TO}` : TO;
        "directory" !== SO.kind ? MO.push(OO) : MO.push(...await EO(SO, OO))
      }
      return MO
    }
    async function PO(OO, DO, MO) {
      const TO = LO(DO),
        SO = await (0, kO.n)(OO, TO);
      if (!SO) return;
      const HO = new Set([gO(DO), "package.json"]);
      if (MO)
        for (const kO of Object.keys(DO.files)) HO.add(kO);
      const IO = await EO(SO),
        uO = new Set;
      for (const LO of IO) {
        if (HO.has(LO)) continue;
        await (0, kO.F)(OO, `${TO}/${LO}`);
        const DO = LO.split("/");
        for (let OO = 1; OO < DO.length; OO++) uO.add(DO.slice(0, OO).join("/"))
      }
      const aO = [...uO].sort(((OO, DO) => DO.split("/").length - OO.split("/").length));
      for (const LO of aO) try {
        await (0, kO.F)(OO, `${TO}/${LO}`)
      } catch (QO) {
        if (QO instanceof DOMException && "InvalidModificationError" === QO.name) continue;
        throw QO
      }
    }

    function xO(OO) {
      const DO = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const TO of Object.values(IO.e)) DO[TO.specifier] = [`.${TO.typesVfsPath}`];
      const MO = [];
      for (const TO of OO)
        for (const OO of Object.keys(TO.files)) MO.push(QO((0, uO.t)(TO.name, OO)));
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
          paths: DO
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...MO]
      }, null, "\t") + "\n"
    }
    async function XO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const MO = new Set(DO.map((OO => OO.name))),
        gO = Object.values(IO.e).flatMap((DO => {
          const TO = QO(DO.typesVfsPath),
            SO = `${LO(DO)}/package.json`;
          return [...MO.has(DO.name) ? Object.entries(DO.files).map((MO => {
            let [TO, SO] = MO;
            return (0, kO.P)(OO, QO((0, uO.t)(DO.name, TO)), SO)
          })) : [], (0, kO.P)(OO, TO, DO.types), (0, kO.P)(OO, SO, zO(DO))]
        }));
      await Promise.all([(0, kO.P)(OO, "node_modules/@bloxd/index.d.ts", TO.default), (0, kO.P)(OO, "node_modules/@bloxd/globals.d.ts", HO.d), (0, kO.P)(OO, "node_modules/@bloxd/lib.d.ts", SO.b), (0, kO.P)(OO, "node_modules/@bloxd/package.json", aO), (0, kO.P)(OO, "tsconfig.json", xO(DO)), ...gO]), await Promise.all(Object.values(IO.e).map((DO => PO(OO, DO, MO.has(DO.name)))))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);