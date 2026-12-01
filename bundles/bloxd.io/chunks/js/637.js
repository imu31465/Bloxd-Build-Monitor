export const id = 637;
export const ids = [637];
export const modules = {
  54802: (rr, Lr, tr) => {
    tr.d(Lr, {
      ensureLocalBloxdTypes: () => Zr
    });
    var pr = tr(6042),
      sr = tr(54685),
      Kr = tr(54683),
      Cr = tr(39001),
      br = tr(39009),
      kr = tr(39019);
    const Sr = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Rr(rr) {
      return rr.replace(/^\//, "")
    }

    function Nr(rr) {
      return Rr((0, br.u)(rr.name, "")).replace(/\/$/, "")
    }

    function yr(rr) {
      return rr.typesVfsPath.slice(rr.typesVfsPath.lastIndexOf("/") + 1)
    }

    function qr(rr) {
      return JSON.stringify({
        name: rr.specifier,
        types: yr(rr)
      }, null, "\t") + "\n"
    }
    async function Br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const tr = [];
      for await (const [pr, sr] of rr.entries()) {
        const rr = Lr ? `${Lr}/${pr}` : pr;
        "directory" !== sr.kind ? tr.push(rr) : tr.push(...await Br(sr, rr))
      }
      return tr
    }
    async function ar(rr, Lr, tr) {
      const pr = Nr(Lr),
        sr = await (0, kr.o)(rr, pr);
      if (!sr) return;
      const Kr = new Set([yr(Lr), "package.json"]);
      if (tr)
        for (const kr of Object.keys(Lr.files)) Kr.add(kr);
      const Cr = await Br(sr),
        br = new Set;
      for (const Nr of Cr) {
        if (Kr.has(Nr)) continue;
        await (0, kr.B)(rr, `${pr}/${Nr}`);
        const Lr = Nr.split("/");
        for (let rr = 1; rr < Lr.length; rr++) br.add(Lr.slice(0, rr).join("/"))
      }
      const Sr = [...br].sort(((rr, Lr) => Lr.split("/").length - rr.split("/").length));
      for (const Nr of Sr) try {
        await (0, kr.B)(rr, `${pr}/${Nr}`)
      } catch (Rr) {
        if (Rr instanceof DOMException && "InvalidModificationError" === Rr.name) continue;
        throw Rr
      }
    }

    function er(rr) {
      const Lr = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const pr of Object.values(Cr.f)) Lr[pr.specifier] = [`.${pr.typesVfsPath}`];
      const tr = [];
      for (const pr of rr)
        for (const rr of Object.keys(pr.files)) tr.push(Rr((0, br.u)(pr.name, rr)));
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
          paths: Lr
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...tr]
      }, null, "\t") + "\n"
    }
    async function Zr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const tr = new Set(Lr.map((rr => rr.name))),
        yr = Object.values(Cr.f).flatMap((Lr => {
          const pr = Rr(Lr.typesVfsPath),
            sr = `${Nr(Lr)}/package.json`;
          return [...tr.has(Lr.name) ? Object.entries(Lr.files).map((tr => {
            let [pr, sr] = tr;
            return (0, kr.J)(rr, Rr((0, br.u)(Lr.name, pr)), sr)
          })) : [], (0, kr.J)(rr, pr, Lr.types), (0, kr.J)(rr, sr, qr(Lr))]
        }));
      await Promise.all([(0, kr.J)(rr, "node_modules/@bloxd/index.d.ts", pr.default), (0, kr.J)(rr, "node_modules/@bloxd/globals.d.ts", Kr.b), (0, kr.J)(rr, "node_modules/@bloxd/lib.d.ts", sr.e), (0, kr.J)(rr, "node_modules/@bloxd/package.json", Sr), (0, kr.J)(rr, "tsconfig.json", er(Lr)), ...yr]), await Promise.all(Object.values(Cr.f).map((Lr => ar(rr, Lr, tr.has(Lr.name)))))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);