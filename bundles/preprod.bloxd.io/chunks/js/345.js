export const id = 345;
export const ids = [345];
export const modules = {
  53764: (TT, wT, NT) => {
    NT.d(wT, {
      ensureLocalBloxdTypes: () => ST
    });
    var dT = NT(7214),
      yT = NT(53436),
      rT = NT(53431),
      xT = NT(40629),
      YT = NT(40643),
      GT = NT(40655);
    const oT = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function VT(TT) {
      return TT.replace(/^\//, "")
    }

    function hT(TT) {
      return VT((0, YT.r)(TT.name, "")).replace(/\/$/, "")
    }

    function mT(TT) {
      return TT.typesVfsPath.slice(TT.typesVfsPath.lastIndexOf("/") + 1)
    }

    function WT(TT) {
      return JSON.stringify({
        name: TT.specifier,
        types: mT(TT)
      }, null, "\t") + "\n"
    }
    async function BT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const NT = [];
      for await (const [dT, yT] of TT.entries()) {
        const TT = wT ? `${wT}/${dT}` : dT;
        "directory" !== yT.kind ? NT.push(TT) : NT.push(...await BT(yT, TT))
      }
      return NT
    }
    async function FT(TT, wT, NT) {
      const dT = hT(wT),
        yT = await (0, GT.i)(TT, dT);
      if (!yT) return;
      const rT = new Set([mT(wT), "package.json"]);
      if (NT)
        for (const GT of Object.keys(wT.files)) rT.add(GT);
      const xT = await BT(yT),
        YT = new Set;
      for (const hT of xT) {
        if (rT.has(hT)) continue;
        await (0, GT.C)(TT, `${dT}/${hT}`);
        const wT = hT.split("/");
        for (let TT = 1; TT < wT.length; TT++) YT.add(wT.slice(0, TT).join("/"))
      }
      const oT = [...YT].sort(((TT, wT) => wT.split("/").length - TT.split("/").length));
      for (const hT of oT) try {
        await (0, GT.C)(TT, `${dT}/${hT}`)
      } catch (VT) {
        if (VT instanceof DOMException && "InvalidModificationError" === VT.name) continue;
        throw VT
      }
    }

    function RT(TT) {
      const wT = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const dT of Object.values(xT.g)) wT[dT.specifier] = [`.${dT.typesVfsPath}`];
      const NT = [];
      for (const dT of TT)
        for (const TT of Object.keys(dT.files)) NT.push(VT((0, YT.r)(dT.name, TT)));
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
          paths: wT
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...NT]
      }, null, "\t") + "\n"
    }
    async function ST(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const NT = new Set(wT.map((TT => TT.name))),
        mT = Object.values(xT.g).flatMap((wT => {
          const dT = VT(wT.typesVfsPath),
            yT = `${hT(wT)}/package.json`;
          return [...NT.has(wT.name) ? Object.entries(wT.files).map((NT => {
            let [dT, yT] = NT;
            return (0, GT.H)(TT, VT((0, YT.r)(wT.name, dT)), yT)
          })) : [], (0, GT.H)(TT, dT, wT.types), (0, GT.H)(TT, yT, WT(wT))]
        }));
      await Promise.all([(0, GT.H)(TT, "node_modules/@bloxd/index.d.ts", dT.default), (0, GT.H)(TT, "node_modules/@bloxd/globals.d.ts", rT.b), (0, GT.H)(TT, "node_modules/@bloxd/lib.d.ts", yT.e), (0, GT.H)(TT, "node_modules/@bloxd/package.json", oT), (0, GT.H)(TT, "tsconfig.json", RT(wT)), ...mT]), await Promise.all(Object.values(xT.g).map((wT => FT(TT, wT, NT.has(wT.name)))))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);