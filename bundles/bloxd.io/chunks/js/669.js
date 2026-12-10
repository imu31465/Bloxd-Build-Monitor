export const id = 669;
export const ids = [669];
export const modules = {
  57388: (ss, ws, Gs) => {
    Gs.d(ws, {
      ensureLocalBloxdTypes: () => Ms
    });
    var us = Gs(7039),
      ns = Gs(57121),
      cs = Gs(57113),
      Es = Gs(40826),
      Ks = Gs(40832),
      bs = Gs(40845);
    const os = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Zs(ss) {
      return ss.replace(/^\//, "")
    }

    function Us(ss) {
      return Zs((0, Ks.x)(ss.name, "")).replace(/\/$/, "")
    }

    function Ps(ss) {
      return ss.typesVfsPath.slice(ss.typesVfsPath.lastIndexOf("/") + 1)
    }

    function xs(ss) {
      return JSON.stringify({
        name: ss.specifier,
        types: Ps(ss)
      }, null, "\t") + "\n"
    }
    async function qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Gs = [];
      for await (const [us, ns] of ss.entries()) {
        const ss = ws ? `${ws}/${us}` : us;
        "directory" !== ns.kind ? Gs.push(ss) : Gs.push(...await qs(ns, ss))
      }
      return Gs
    }
    async function ks(ss, ws, Gs) {
      const us = Us(ws),
        ns = await (0, bs.h)(ss, us);
      if (!ns) return;
      const cs = new Set([Ps(ws), "package.json"]);
      if (Gs)
        for (const bs of Object.keys(ws.files)) cs.add(bs);
      const Es = await qs(ns),
        Ks = new Set;
      for (const Us of Es) {
        if (cs.has(Us)) continue;
        await (0, bs.t)(ss, `${us}/${Us}`);
        const ws = Us.split("/");
        for (let ss = 1; ss < ws.length; ss++) Ks.add(ws.slice(0, ss).join("/"))
      }
      const os = [...Ks].sort(((ss, ws) => ws.split("/").length - ss.split("/").length));
      for (const Us of os) try {
        await (0, bs.t)(ss, `${us}/${Us}`)
      } catch (Zs) {
        if (Zs instanceof DOMException && "InvalidModificationError" === Zs.name) continue;
        throw Zs
      }
    }

    function Qs(ss) {
      const ws = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const us of Object.values(Es.e)) ws[us.specifier] = [`.${us.typesVfsPath}`];
      const Gs = [];
      for (const us of ss)
        for (const ss of Object.keys(us.files)) Gs.push(Zs((0, Ks.x)(us.name, ss)));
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
          paths: ws
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Gs]
      }, null, "\t") + "\n"
    }
    async function Ms(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Gs = new Set(ws.map((ss => ss.name))),
        Ps = Object.values(Es.e).flatMap((ws => {
          const us = Zs(ws.typesVfsPath),
            ns = `${Us(ws)}/package.json`;
          return [...Gs.has(ws.name) ? Object.entries(ws.files).map((Gs => {
            let [us, ns] = Gs;
            return (0, bs.z)(ss, Zs((0, Ks.x)(ws.name, us)), ns)
          })) : [], (0, bs.z)(ss, us, ws.types), (0, bs.z)(ss, ns, xs(ws))]
        }));
      await Promise.all([(0, bs.z)(ss, "node_modules/@bloxd/index.d.ts", us.default), (0, bs.z)(ss, "node_modules/@bloxd/globals.d.ts", cs.d), (0, bs.z)(ss, "node_modules/@bloxd/lib.d.ts", ns.b), (0, bs.z)(ss, "node_modules/@bloxd/package.json", os), (0, bs.z)(ss, "tsconfig.json", Qs(ws)), ...Ps]), await Promise.all(Object.values(Es.e).map((ws => ks(ss, ws, Gs.has(ws.name)))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);