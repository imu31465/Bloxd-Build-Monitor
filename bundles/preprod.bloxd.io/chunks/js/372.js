export const id = 372;
export const ids = [372];
export const modules = {
  55766: (kk, ek, Ck) => {
    Ck.d(ek, {
      ensureLocalBloxdTypes: () => xk
    });
    var Xk = Ck(8575),
      Sk = Ck(55439),
      Tk = Ck(55432),
      wk = Ck(43216),
      ik = Ck(43222),
      Gk = Ck(43233);
    const Vk = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Yk(kk) {
      return kk.replace(/^\//, "")
    }

    function dk(kk) {
      return Yk((0, ik.r)(kk.name, "")).replace(/\/$/, "")
    }

    function uk(kk) {
      return kk.typesVfsPath.slice(kk.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Kk(kk) {
      return JSON.stringify({
        name: kk.specifier,
        types: uk(kk)
      }, null, "\t") + "\n"
    }
    async function Qk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Ck = [];
      for await (const [Xk, Sk] of kk.entries()) {
        const kk = ek ? `${ek}/${Xk}` : Xk;
        "directory" !== Sk.kind ? Ck.push(kk) : Ck.push(...await Qk(Sk, kk))
      }
      return Ck
    }
    async function Jk(kk, ek, Ck) {
      const Xk = dk(ek),
        Sk = await (0, Gk.g)(kk, Xk);
      if (!Sk) return;
      const Tk = new Set([uk(ek), "package.json"]);
      if (Ck)
        for (const Gk of Object.keys(ek.files)) Tk.add(Gk);
      const wk = await Qk(Sk),
        ik = new Set;
      for (const dk of wk) {
        if (Tk.has(dk)) continue;
        await (0, Gk.z)(kk, `${Xk}/${dk}`);
        const ek = dk.split("/");
        for (let kk = 1; kk < ek.length; kk++) ik.add(ek.slice(0, kk).join("/"))
      }
      const Vk = [...ik].sort(((kk, ek) => ek.split("/").length - kk.split("/").length));
      for (const dk of Vk) try {
        await (0, Gk.z)(kk, `${Xk}/${dk}`)
      } catch (Yk) {
        if (Yk instanceof DOMException && "InvalidModificationError" === Yk.name) continue;
        throw Yk
      }
    }

    function Pk(kk) {
      const ek = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Xk of Object.values(wk.f)) ek[Xk.specifier] = [`.${Xk.typesVfsPath}`];
      const Ck = [];
      for (const Xk of kk)
        for (const kk of Object.keys(Xk.files)) Ck.push(Yk((0, ik.r)(Xk.name, kk)));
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
          paths: ek
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Ck]
      }, null, "\t") + "\n"
    }
    async function xk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Ck = new Set(ek.map((kk => kk.name))),
        uk = Object.values(wk.f).flatMap((ek => {
          const Xk = Yk(ek.typesVfsPath),
            Sk = `${dk(ek)}/package.json`;
          return [...Ck.has(ek.name) ? Object.entries(ek.files).map((Ck => {
            let [Xk, Sk] = Ck;
            return (0, Gk.H)(kk, Yk((0, ik.r)(ek.name, Xk)), Sk)
          })) : [], (0, Gk.H)(kk, Xk, ek.types), (0, Gk.H)(kk, Sk, Kk(ek))]
        }));
      await Promise.all([(0, Gk.H)(kk, "node_modules/@bloxd/index.d.ts", Xk.default), (0, Gk.H)(kk, "node_modules/@bloxd/globals.d.ts", Tk.b), (0, Gk.H)(kk, "node_modules/@bloxd/lib.d.ts", Sk.b), (0, Gk.H)(kk, "node_modules/@bloxd/package.json", Vk), (0, Gk.H)(kk, "tsconfig.json", Pk(ek)), ...uk]), await Promise.all(Object.values(wk.f).map((ek => Jk(kk, ek, Ck.has(ek.name)))))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);