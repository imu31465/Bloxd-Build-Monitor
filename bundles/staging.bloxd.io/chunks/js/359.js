export const id = 359;
export const ids = [359];
export const modules = {
  54976: (pp, op, gp) => {
    gp.d(op, {
      ensureLocalBloxdTypes: () => Up
    });
    var Zp = gp(7392),
      Tp = gp(54674),
      zp = gp(54672),
      Op = gp(41666),
      Dp = gp(41674),
      ap = gp(41682);
    const Bp = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Ip(pp) {
      return pp.replace(/^\//, "")
    }

    function lp(pp) {
      return Ip((0, Dp.s)(pp.name, "")).replace(/\/$/, "")
    }

    function bp(pp) {
      return pp.typesVfsPath.slice(pp.typesVfsPath.lastIndexOf("/") + 1)
    }

    function jp(pp) {
      return JSON.stringify({
        name: pp.specifier,
        types: bp(pp)
      }, null, "\t") + "\n"
    }
    async function qp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const gp = [];
      for await (const [Zp, Tp] of pp.entries()) {
        const pp = op ? `${op}/${Zp}` : Zp;
        "directory" !== Tp.kind ? gp.push(pp) : gp.push(...await qp(Tp, pp))
      }
      return gp
    }
    async function Cp(pp, op, gp) {
      const Zp = lp(op),
        Tp = await (0, ap.g)(pp, Zp);
      if (!Tp) return;
      const zp = new Set([bp(op), "package.json"]);
      if (gp)
        for (const ap of Object.keys(op.files)) zp.add(ap);
      const Op = await qp(Tp),
        Dp = new Set;
      for (const lp of Op) {
        if (zp.has(lp)) continue;
        await (0, ap.w)(pp, `${Zp}/${lp}`);
        const op = lp.split("/");
        for (let pp = 1; pp < op.length; pp++) Dp.add(op.slice(0, pp).join("/"))
      }
      const Bp = [...Dp].sort(((pp, op) => op.split("/").length - pp.split("/").length));
      for (const lp of Bp) try {
        await (0, ap.w)(pp, `${Zp}/${lp}`)
      } catch (Ip) {
        if (Ip instanceof DOMException && "InvalidModificationError" === Ip.name) continue;
        throw Ip
      }
    }

    function ip(pp) {
      const op = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Zp of Object.values(Op.c)) op[Zp.specifier] = [`.${Zp.typesVfsPath}`];
      const gp = [];
      for (const Zp of pp)
        for (const pp of Object.keys(Zp.files)) gp.push(Ip((0, Dp.s)(Zp.name, pp)));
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
          paths: op
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...gp]
      }, null, "\t") + "\n"
    }
    async function Up(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const gp = new Set(op.map((pp => pp.name))),
        bp = Object.values(Op.c).flatMap((op => {
          const Zp = Ip(op.typesVfsPath),
            Tp = `${lp(op)}/package.json`;
          return [...gp.has(op.name) ? Object.entries(op.files).map((gp => {
            let [Zp, Tp] = gp;
            return (0, ap.E)(pp, Ip((0, Dp.s)(op.name, Zp)), Tp)
          })) : [], (0, ap.E)(pp, Zp, op.types), (0, ap.E)(pp, Tp, jp(op))]
        }));
      await Promise.all([(0, ap.E)(pp, "node_modules/@bloxd/index.d.ts", Zp.default), (0, ap.E)(pp, "node_modules/@bloxd/globals.d.ts", zp.b), (0, ap.E)(pp, "node_modules/@bloxd/lib.d.ts", Tp.d), (0, ap.E)(pp, "node_modules/@bloxd/package.json", Bp), (0, ap.E)(pp, "tsconfig.json", ip(op)), ...bp]), await Promise.all(Object.values(Op.c).map((op => Cp(pp, op, gp.has(op.name)))))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);