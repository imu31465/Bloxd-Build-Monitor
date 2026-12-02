export const id = 639;
export const ids = [639];
export const modules = {
  55297: (VV, XV, PV) => {
    PV.d(XV, {
      ensureLocalBloxdTypes: () => nV
    });
    var tV = PV(6187),
      pV = PV(55186),
      fV = PV(55180),
      IV = PV(39714),
      SV = PV(39723),
      gV = PV(39739);
    const jV = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function ZV(VV) {
      return VV.replace(/^\//, "")
    }

    function cV(VV) {
      return ZV((0, SV.q)(VV.name, "")).replace(/\/$/, "")
    }

    function bV(VV) {
      return VV.typesVfsPath.slice(VV.typesVfsPath.lastIndexOf("/") + 1)
    }

    function kV(VV) {
      return JSON.stringify({
        name: VV.specifier,
        types: bV(VV)
      }, null, "\t") + "\n"
    }
    async function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const PV = [];
      for await (const [tV, pV] of VV.entries()) {
        const VV = XV ? `${XV}/${tV}` : tV;
        "directory" !== pV.kind ? PV.push(VV) : PV.push(...await LV(pV, VV))
      }
      return PV
    }
    async function TV(VV, XV, PV) {
      const tV = cV(XV),
        pV = await (0, gV.h)(VV, tV);
      if (!pV) return;
      const fV = new Set([bV(XV), "package.json"]);
      if (PV)
        for (const gV of Object.keys(XV.files)) fV.add(gV);
      const IV = await LV(pV),
        SV = new Set;
      for (const cV of IV) {
        if (fV.has(cV)) continue;
        await (0, gV.B)(VV, `${tV}/${cV}`);
        const XV = cV.split("/");
        for (let VV = 1; VV < XV.length; VV++) SV.add(XV.slice(0, VV).join("/"))
      }
      const jV = [...SV].sort(((VV, XV) => XV.split("/").length - VV.split("/").length));
      for (const cV of jV) try {
        await (0, gV.B)(VV, `${tV}/${cV}`)
      } catch (ZV) {
        if (ZV instanceof DOMException && "InvalidModificationError" === ZV.name) continue;
        throw ZV
      }
    }

    function wV(VV) {
      const XV = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const tV of Object.values(IV.f)) XV[tV.specifier] = [`.${tV.typesVfsPath}`];
      const PV = [];
      for (const tV of VV)
        for (const VV of Object.keys(tV.files)) PV.push(ZV((0, SV.q)(tV.name, VV)));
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
          paths: XV
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...PV]
      }, null, "\t") + "\n"
    }
    async function nV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const PV = new Set(XV.map((VV => VV.name))),
        bV = Object.values(IV.f).flatMap((XV => {
          const tV = ZV(XV.typesVfsPath),
            pV = `${cV(XV)}/package.json`;
          return [...PV.has(XV.name) ? Object.entries(XV.files).map((PV => {
            let [tV, pV] = PV;
            return (0, gV.J)(VV, ZV((0, SV.q)(XV.name, tV)), pV)
          })) : [], (0, gV.J)(VV, tV, XV.types), (0, gV.J)(VV, pV, kV(XV))]
        }));
      await Promise.all([(0, gV.J)(VV, "node_modules/@bloxd/index.d.ts", tV.default), (0, gV.J)(VV, "node_modules/@bloxd/globals.d.ts", fV.e), (0, gV.J)(VV, "node_modules/@bloxd/lib.d.ts", pV.b), (0, gV.J)(VV, "node_modules/@bloxd/package.json", jV), (0, gV.J)(VV, "tsconfig.json", wV(XV)), ...bV]), await Promise.all(Object.values(IV.f).map((XV => TV(VV, XV, PV.has(XV.name)))))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);