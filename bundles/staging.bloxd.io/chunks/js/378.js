export const id = 378;
export const ids = [378];
export const modules = {
  55694: (kk, Rk, jk) => {
    jk.d(Rk, {
      ensureLocalBloxdTypes: () => bk
    });
    var rk = jk(7769),
      Yk = jk(55375),
      Qk = jk(55370),
      wk = jk(42416),
      Tk = jk(42429),
      ck = jk(42438);
    const yk = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Uk(kk) {
      return kk.replace(/^\//, "")
    }

    function Ak(kk) {
      return Uk((0, Tk.y)(kk.name, "")).replace(/\/$/, "")
    }

    function Ck(kk) {
      return kk.typesVfsPath.slice(kk.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Ek(kk) {
      return JSON.stringify({
        name: kk.specifier,
        types: Ck(kk)
      }, null, "\t") + "\n"
    }
    async function Gk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const jk = [];
      for await (const [rk, Yk] of kk.entries()) {
        const kk = Rk ? `${Rk}/${rk}` : rk;
        "directory" !== Yk.kind ? jk.push(kk) : jk.push(...await Gk(Yk, kk))
      }
      return jk
    }
    async function Lk(kk, Rk, jk) {
      const rk = Ak(Rk),
        Yk = await (0, ck.n)(kk, rk);
      if (!Yk) return;
      const Qk = new Set([Ck(Rk), "package.json"]);
      if (jk)
        for (const ck of Object.keys(Rk.files)) Qk.add(ck);
      const wk = await Gk(Yk),
        Tk = new Set;
      for (const Ak of wk) {
        if (Qk.has(Ak)) continue;
        await (0, ck.B)(kk, `${rk}/${Ak}`);
        const Rk = Ak.split("/");
        for (let kk = 1; kk < Rk.length; kk++) Tk.add(Rk.slice(0, kk).join("/"))
      }
      const yk = [...Tk].sort(((kk, Rk) => Rk.split("/").length - kk.split("/").length));
      for (const Ak of yk) try {
        await (0, ck.B)(kk, `${rk}/${Ak}`)
      } catch (Uk) {
        if (Uk instanceof DOMException && "InvalidModificationError" === Uk.name) continue;
        throw Uk
      }
    }

    function Dk(kk) {
      const Rk = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const rk of Object.values(wk.h)) Rk[rk.specifier] = [`.${rk.typesVfsPath}`];
      const jk = [];
      for (const rk of kk)
        for (const kk of Object.keys(rk.files)) jk.push(Uk((0, Tk.y)(rk.name, kk)));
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
          paths: Rk
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...jk]
      }, null, "\t") + "\n"
    }
    async function bk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const jk = new Set(Rk.map((kk => kk.name))),
        Ck = Object.values(wk.h).flatMap((Rk => {
          const rk = Uk(Rk.typesVfsPath),
            Yk = `${Ak(Rk)}/package.json`;
          return [...jk.has(Rk.name) ? Object.entries(Rk.files).map((jk => {
            let [rk, Yk] = jk;
            return (0, ck.M)(kk, Uk((0, Tk.y)(Rk.name, rk)), Yk)
          })) : [], (0, ck.M)(kk, rk, Rk.types), (0, ck.M)(kk, Yk, Ek(Rk))]
        }));
      await Promise.all([(0, ck.M)(kk, "node_modules/@bloxd/index.d.ts", rk.default), (0, ck.M)(kk, "node_modules/@bloxd/globals.d.ts", Qk.b), (0, ck.M)(kk, "node_modules/@bloxd/lib.d.ts", Yk.c), (0, ck.M)(kk, "node_modules/@bloxd/package.json", yk), (0, ck.M)(kk, "tsconfig.json", Dk(Rk)), ...Ck]), await Promise.all(Object.values(wk.h).map((Rk => Lk(kk, Rk, jk.has(Rk.name)))))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);