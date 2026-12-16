export const id = 378;
export const ids = [378];
export const modules = {
  55790: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      ensureLocalBloxdTypes: () => gw
    });
    var Fw = Uw(7743),
      Dw = Uw(55469),
      uw = Uw(55461),
      jw = Uw(42156),
      pw = Uw(42167),
      ow = Uw(42179);
    const Lw = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Kw(ww) {
      return ww.replace(/^\//, "")
    }

    function tw(ww) {
      return Kw((0, pw.u)(ww.name, "")).replace(/\/$/, "")
    }

    function ew(ww) {
      return ww.typesVfsPath.slice(ww.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Qw(ww) {
      return JSON.stringify({
        name: ww.specifier,
        types: ew(ww)
      }, null, "\t") + "\n"
    }
    async function hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Uw = [];
      for await (const [Fw, Dw] of ww.entries()) {
        const ww = Pw ? `${Pw}/${Fw}` : Fw;
        "directory" !== Dw.kind ? Uw.push(ww) : Uw.push(...await hw(Dw, ww))
      }
      return Uw
    }
    async function Ew(ww, Pw, Uw) {
      const Fw = tw(Pw),
        Dw = await (0, ow.l)(ww, Fw);
      if (!Dw) return;
      const uw = new Set([ew(Pw), "package.json"]);
      if (Uw)
        for (const ow of Object.keys(Pw.files)) uw.add(ow);
      const jw = await hw(Dw),
        pw = new Set;
      for (const tw of jw) {
        if (uw.has(tw)) continue;
        await (0, ow.J)(ww, `${Fw}/${tw}`);
        const Pw = tw.split("/");
        for (let ww = 1; ww < Pw.length; ww++) pw.add(Pw.slice(0, ww).join("/"))
      }
      const Lw = [...pw].sort(((ww, Pw) => Pw.split("/").length - ww.split("/").length));
      for (const tw of Lw) try {
        await (0, ow.J)(ww, `${Fw}/${tw}`)
      } catch (Kw) {
        if (Kw instanceof DOMException && "InvalidModificationError" === Kw.name) continue;
        throw Kw
      }
    }

    function Zw(ww) {
      const Pw = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Fw of Object.values(jw.g)) Pw[Fw.specifier] = [`.${Fw.typesVfsPath}`];
      const Uw = [];
      for (const Fw of ww)
        for (const ww of Object.keys(Fw.files)) Uw.push(Kw((0, pw.u)(Fw.name, ww)));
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
          paths: Pw
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Uw]
      }, null, "\t") + "\n"
    }
    async function gw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Uw = new Set(Pw.map((ww => ww.name))),
        ew = Object.values(jw.g).flatMap((Pw => {
          const Fw = Kw(Pw.typesVfsPath),
            Dw = `${tw(Pw)}/package.json`;
          return [...Uw.has(Pw.name) ? Object.entries(Pw.files).map((Uw => {
            let [Fw, Dw] = Uw;
            return (0, ow.R)(ww, Kw((0, pw.u)(Pw.name, Fw)), Dw)
          })) : [], (0, ow.R)(ww, Fw, Pw.types), (0, ow.R)(ww, Dw, Qw(Pw))]
        }));
      await Promise.all([(0, ow.R)(ww, "node_modules/@bloxd/index.d.ts", Fw.default), (0, ow.R)(ww, "node_modules/@bloxd/globals.d.ts", uw.e), (0, ow.R)(ww, "node_modules/@bloxd/lib.d.ts", Dw.d), (0, ow.R)(ww, "node_modules/@bloxd/package.json", Lw), (0, ow.R)(ww, "tsconfig.json", Zw(Pw)), ...ew]), await Promise.all(Object.values(jw.g).map((Pw => Ew(ww, Pw, Uw.has(Pw.name)))))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);