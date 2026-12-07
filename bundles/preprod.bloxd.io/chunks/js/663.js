export const id = 663;
export const ids = [663];
export const modules = {
  57139: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      ensureLocalBloxdTypes: () => ib
    });
    var Yb = Qb(6786),
      Vb = Qb(56847),
      Hb = Qb(56844),
      Sb = Qb(40355),
      rb = Qb(40364),
      fb = Qb(40377);
    const mb = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Ab(bb) {
      return bb.replace(/^\//, "")
    }

    function Fb(bb) {
      return Ab((0, rb.q)(bb.name, "")).replace(/\/$/, "")
    }

    function wb(bb) {
      return bb.typesVfsPath.slice(bb.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Xb(bb) {
      return JSON.stringify({
        name: bb.specifier,
        types: wb(bb)
      }, null, "\t") + "\n"
    }
    async function Gb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Qb = [];
      for await (const [Yb, Vb] of bb.entries()) {
        const bb = Lb ? `${Lb}/${Yb}` : Yb;
        "directory" !== Vb.kind ? Qb.push(bb) : Qb.push(...await Gb(Vb, bb))
      }
      return Qb
    }
    async function Tb(bb, Lb, Qb) {
      const Yb = Fb(Lb),
        Vb = await (0, fb.g)(bb, Yb);
      if (!Vb) return;
      const Hb = new Set([wb(Lb), "package.json"]);
      if (Qb)
        for (const fb of Object.keys(Lb.files)) Hb.add(fb);
      const Sb = await Gb(Vb),
        rb = new Set;
      for (const Fb of Sb) {
        if (Hb.has(Fb)) continue;
        await (0, fb.y)(bb, `${Yb}/${Fb}`);
        const Lb = Fb.split("/");
        for (let bb = 1; bb < Lb.length; bb++) rb.add(Lb.slice(0, bb).join("/"))
      }
      const mb = [...rb].sort(((bb, Lb) => Lb.split("/").length - bb.split("/").length));
      for (const Fb of mb) try {
        await (0, fb.y)(bb, `${Yb}/${Fb}`)
      } catch (Ab) {
        if (Ab instanceof DOMException && "InvalidModificationError" === Ab.name) continue;
        throw Ab
      }
    }

    function kb(bb) {
      const Lb = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Yb of Object.values(Sb.f)) Lb[Yb.specifier] = [`.${Yb.typesVfsPath}`];
      const Qb = [];
      for (const Yb of bb)
        for (const bb of Object.keys(Yb.files)) Qb.push(Ab((0, rb.q)(Yb.name, bb)));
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
          paths: Lb
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Qb]
      }, null, "\t") + "\n"
    }
    async function ib(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Qb = new Set(Lb.map((bb => bb.name))),
        wb = Object.values(Sb.f).flatMap((Lb => {
          const Yb = Ab(Lb.typesVfsPath),
            Vb = `${Fb(Lb)}/package.json`;
          return [...Qb.has(Lb.name) ? Object.entries(Lb.files).map((Qb => {
            let [Yb, Vb] = Qb;
            return (0, fb.F)(bb, Ab((0, rb.q)(Lb.name, Yb)), Vb)
          })) : [], (0, fb.F)(bb, Yb, Lb.types), (0, fb.F)(bb, Vb, Xb(Lb))]
        }));
      await Promise.all([(0, fb.F)(bb, "node_modules/@bloxd/index.d.ts", Yb.default), (0, fb.F)(bb, "node_modules/@bloxd/globals.d.ts", Hb.b), (0, fb.F)(bb, "node_modules/@bloxd/lib.d.ts", Vb.e), (0, fb.F)(bb, "node_modules/@bloxd/package.json", mb), (0, fb.F)(bb, "tsconfig.json", kb(Lb)), ...wb]), await Promise.all(Object.values(Sb.f).map((Lb => Tb(bb, Lb, Qb.has(Lb.name)))))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);