export const id = 621;
export const ids = [621];
export const modules = {
  53887: (XX, RX, CX) => {
    CX.d(RX, {
      ensureLocalBloxdTypes: () => bX
    });
    var fX = CX(5507),
      aX = CX(53797),
      nX = CX(53791),
      AX = CX(38309),
      oX = CX(38320),
      iX = CX(38330);
    const LX = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function cX(XX) {
      return XX.replace(/^\//, "")
    }

    function dX(XX) {
      return cX((0, oX.r)(XX.name, "")).replace(/\/$/, "")
    }

    function hX(XX) {
      return XX.typesVfsPath.slice(XX.typesVfsPath.lastIndexOf("/") + 1)
    }

    function PX(XX) {
      return JSON.stringify({
        name: XX.specifier,
        types: hX(XX)
      }, null, "\t") + "\n"
    }
    async function GX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const CX = [];
      for await (const [fX, aX] of XX.entries()) {
        const XX = RX ? `${RX}/${fX}` : fX;
        "directory" !== aX.kind ? CX.push(XX) : CX.push(...await GX(aX, XX))
      }
      return CX
    }
    async function NX(XX, RX, CX) {
      const fX = dX(RX),
        aX = await (0, iX.n)(XX, fX);
      if (!aX) return;
      const nX = new Set([hX(RX), "package.json"]);
      if (CX)
        for (const iX of Object.keys(RX.files)) nX.add(iX);
      const AX = await GX(aX),
        oX = new Set;
      for (const dX of AX) {
        if (nX.has(dX)) continue;
        await (0, iX.E)(XX, `${fX}/${dX}`);
        const RX = dX.split("/");
        for (let XX = 1; XX < RX.length; XX++) oX.add(RX.slice(0, XX).join("/"))
      }
      const LX = [...oX].sort(((XX, RX) => RX.split("/").length - XX.split("/").length));
      for (const dX of LX) try {
        await (0, iX.E)(XX, `${fX}/${dX}`)
      } catch (cX) {
        if (cX instanceof DOMException && "InvalidModificationError" === cX.name) continue;
        throw cX
      }
    }

    function eX(XX) {
      const RX = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const fX of Object.values(AX.f)) RX[fX.specifier] = [`.${fX.typesVfsPath}`];
      const CX = [];
      for (const fX of XX)
        for (const XX of Object.keys(fX.files)) CX.push(cX((0, oX.r)(fX.name, XX)));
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
          paths: RX
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...CX]
      }, null, "\t") + "\n"
    }
    async function bX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const CX = new Set(RX.map((XX => XX.name))),
        hX = Object.values(AX.f).flatMap((RX => {
          const fX = cX(RX.typesVfsPath),
            aX = `${dX(RX)}/package.json`;
          return [...CX.has(RX.name) ? Object.entries(RX.files).map((CX => {
            let [fX, aX] = CX;
            return (0, iX.M)(XX, cX((0, oX.r)(RX.name, fX)), aX)
          })) : [], (0, iX.M)(XX, fX, RX.types), (0, iX.M)(XX, aX, PX(RX))]
        }));
      await Promise.all([(0, iX.M)(XX, "node_modules/@bloxd/index.d.ts", fX.default), (0, iX.M)(XX, "node_modules/@bloxd/globals.d.ts", nX.b), (0, iX.M)(XX, "node_modules/@bloxd/lib.d.ts", aX.b), (0, iX.M)(XX, "node_modules/@bloxd/package.json", LX), (0, iX.M)(XX, "tsconfig.json", eX(RX)), ...hX]), await Promise.all(Object.values(AX.f).map((RX => NX(XX, RX, CX.has(RX.name)))))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);