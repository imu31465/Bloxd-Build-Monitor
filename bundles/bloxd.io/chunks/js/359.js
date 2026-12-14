export const id = 359;
export const ids = [359];
export const modules = {
  55163: (YY, QY, bY) => {
    bY.d(QY, {
      ensureLocalBloxdTypes: () => KY
    });
    var lY = bY(7430),
      HY = bY(54869),
      vY = bY(54864),
      qY = bY(41884),
      BY = bY(41899),
      VY = bY(41912);
    const yY = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function pY(YY) {
      return YY.replace(/^\//, "")
    }

    function ZY(YY) {
      return pY((0, BY.q)(YY.name, "")).replace(/\/$/, "")
    }

    function fY(YY) {
      return YY.typesVfsPath.slice(YY.typesVfsPath.lastIndexOf("/") + 1)
    }

    function CY(YY) {
      return JSON.stringify({
        name: YY.specifier,
        types: fY(YY)
      }, null, "\t") + "\n"
    }
    async function oY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const bY = [];
      for await (const [lY, HY] of YY.entries()) {
        const YY = QY ? `${QY}/${lY}` : lY;
        "directory" !== HY.kind ? bY.push(YY) : bY.push(...await oY(HY, YY))
      }
      return bY
    }
    async function FY(YY, QY, bY) {
      const lY = ZY(QY),
        HY = await (0, VY.j)(YY, lY);
      if (!HY) return;
      const vY = new Set([fY(QY), "package.json"]);
      if (bY)
        for (const VY of Object.keys(QY.files)) vY.add(VY);
      const qY = await oY(HY),
        BY = new Set;
      for (const ZY of qY) {
        if (vY.has(ZY)) continue;
        await (0, VY.C)(YY, `${lY}/${ZY}`);
        const QY = ZY.split("/");
        for (let YY = 1; YY < QY.length; YY++) BY.add(QY.slice(0, YY).join("/"))
      }
      const yY = [...BY].sort(((YY, QY) => QY.split("/").length - YY.split("/").length));
      for (const ZY of yY) try {
        await (0, VY.C)(YY, `${lY}/${ZY}`)
      } catch (pY) {
        if (pY instanceof DOMException && "InvalidModificationError" === pY.name) continue;
        throw pY
      }
    }

    function xY(YY) {
      const QY = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const lY of Object.values(qY.i)) QY[lY.specifier] = [`.${lY.typesVfsPath}`];
      const bY = [];
      for (const lY of YY)
        for (const YY of Object.keys(lY.files)) bY.push(pY((0, BY.q)(lY.name, YY)));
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
          paths: QY
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...bY]
      }, null, "\t") + "\n"
    }
    async function KY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const bY = new Set(QY.map((YY => YY.name))),
        fY = Object.values(qY.i).flatMap((QY => {
          const lY = pY(QY.typesVfsPath),
            HY = `${ZY(QY)}/package.json`;
          return [...bY.has(QY.name) ? Object.entries(QY.files).map((bY => {
            let [lY, HY] = bY;
            return (0, VY.K)(YY, pY((0, BY.q)(QY.name, lY)), HY)
          })) : [], (0, VY.K)(YY, lY, QY.types), (0, VY.K)(YY, HY, CY(QY))]
        }));
      await Promise.all([(0, VY.K)(YY, "node_modules/@bloxd/index.d.ts", lY.default), (0, VY.K)(YY, "node_modules/@bloxd/globals.d.ts", vY.b), (0, VY.K)(YY, "node_modules/@bloxd/lib.d.ts", HY.c), (0, VY.K)(YY, "node_modules/@bloxd/package.json", yY), (0, VY.K)(YY, "tsconfig.json", xY(QY)), ...fY]), await Promise.all(Object.values(qY.i).map((QY => FY(YY, QY, bY.has(QY.name)))))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);