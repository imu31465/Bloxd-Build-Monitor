export const id = 625;
export const ids = [625];
export const modules = {
  54335: (ss, Qs, fs) => {
    fs.d(Qs, {
      ensureLocalBloxdTypes: () => ys
    });
    var Ts = fs(5888),
      ws = fs(54219),
      Ds = fs(54213),
      Ks = fs(38821),
      ls = fs(38831),
      Fs = fs(38843);
    const vs = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Us(ss) {
      return ss.replace(/^\//, "")
    }

    function Hs(ss) {
      return Us((0, ls.v)(ss.name, "")).replace(/\/$/, "")
    }

    function as(ss) {
      return ss.typesVfsPath.slice(ss.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Bs(ss) {
      return JSON.stringify({
        name: ss.specifier,
        types: as(ss)
      }, null, "\t") + "\n"
    }
    async function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const fs = [];
      for await (const [Ts, ws] of ss.entries()) {
        const ss = Qs ? `${Qs}/${Ts}` : Ts;
        "directory" !== ws.kind ? fs.push(ss) : fs.push(...await Os(ws, ss))
      }
      return fs
    }
    async function As(ss, Qs, fs) {
      const Ts = Hs(Qs),
        ws = await (0, Fs.m)(ss, Ts);
      if (!ws) return;
      const Ds = new Set([as(Qs), "package.json"]);
      if (fs)
        for (const Fs of Object.keys(Qs.files)) Ds.add(Fs);
      const Ks = await Os(ws),
        ls = new Set;
      for (const Hs of Ks) {
        if (Ds.has(Hs)) continue;
        await (0, Fs.G)(ss, `${Ts}/${Hs}`);
        const Qs = Hs.split("/");
        for (let ss = 1; ss < Qs.length; ss++) ls.add(Qs.slice(0, ss).join("/"))
      }
      const vs = [...ls].sort(((ss, Qs) => Qs.split("/").length - ss.split("/").length));
      for (const Hs of vs) try {
        await (0, Fs.G)(ss, `${Ts}/${Hs}`)
      } catch (Us) {
        if (Us instanceof DOMException && "InvalidModificationError" === Us.name) continue;
        throw Us
      }
    }

    function Ms(ss) {
      const Qs = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Ts of Object.values(Ks.i)) Qs[Ts.specifier] = [`.${Ts.typesVfsPath}`];
      const fs = [];
      for (const Ts of ss)
        for (const ss of Object.keys(Ts.files)) fs.push(Us((0, ls.v)(Ts.name, ss)));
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
          paths: Qs
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...fs]
      }, null, "\t") + "\n"
    }
    async function ys(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const fs = new Set(Qs.map((ss => ss.name))),
        as = Object.values(Ks.i).flatMap((Qs => {
          const Ts = Us(Qs.typesVfsPath),
            ws = `${Hs(Qs)}/package.json`;
          return [...fs.has(Qs.name) ? Object.entries(Qs.files).map((fs => {
            let [Ts, ws] = fs;
            return (0, Fs.P)(ss, Us((0, ls.v)(Qs.name, Ts)), ws)
          })) : [], (0, Fs.P)(ss, Ts, Qs.types), (0, Fs.P)(ss, ws, Bs(Qs))]
        }));
      await Promise.all([(0, Fs.P)(ss, "node_modules/@bloxd/index.d.ts", Ts.default), (0, Fs.P)(ss, "node_modules/@bloxd/globals.d.ts", Ds.e), (0, Fs.P)(ss, "node_modules/@bloxd/lib.d.ts", ws.b), (0, Fs.P)(ss, "node_modules/@bloxd/package.json", vs), (0, Fs.P)(ss, "tsconfig.json", Ms(Qs)), ...as]), await Promise.all(Object.values(Ks.i).map((Qs => As(ss, Qs, fs.has(Qs.name)))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);