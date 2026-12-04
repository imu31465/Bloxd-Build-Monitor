export const id = 653;
export const ids = [653];
export const modules = {
  56414: (ss, ds, xs) => {
    xs.d(ds, {
      collectImportedWorldCodePluginNames: () => Es
    });
    var fs = xs(3842),
      Bs = xs(40014),
      Gs = xs(56160),
      Ys = xs.n(Gs);

    function Xs(ss) {
      return Ys().isImportDeclaration(ss) && Ys().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        const ds = ss.importClause;
        if (!ds) return !0;
        if (ds.isTypeOnly) return !1;
        const xs = ds.namedBindings;
        return !(xs && !Ys().isNamespaceImport(xs)) || !!ds.name || xs.elements.some((ss => !ss.isTypeOnly))
      }(ss) || Ys().isExportDeclaration(ss) && ss.moduleSpecifier && Ys().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        return !ss.isTypeOnly && (!ss.exportClause || !Ys().isNamedExports(ss.exportClause) || 0 === ss.exportClause.elements.length || ss.exportClause.elements.some((ss => !ss.isTypeOnly)))
      }(ss) ? ss.moduleSpecifier.text : Ys().isImportEqualsDeclaration(ss) && !ss.isTypeOnly && Ys().isExternalModuleReference(ss.moduleReference) && ss.moduleReference.expression && Ys().isStringLiteral(ss.moduleReference.expression) ? ss.moduleReference.expression.text : Ys().isCallExpression(ss) && Ys().isIdentifier(ss.expression) && "require" === ss.expression.text && 1 === ss.arguments.length && Ys().isStringLiteral(ss.arguments[0]) ? ss.arguments[0].text : void 0
    }

    function rs(ss, ds, xs) {
      if (!ds.startsWith("./") && !ds.startsWith("../")) return;
      const Bs = ((ss.includes("/") ? ss.slice(0, ss.lastIndexOf("/") + 1) : "") + ds).split("/"),
        Gs = [];
      for (const fs of Bs)
        if ("" !== fs && "." !== fs)
          if (".." !== fs) Gs.push(fs);
          else {
            if (0 === Gs.length) return;
            Gs.pop()
          } const Ys = Gs.join("/");
      for (const Xs of [Ys, `${Ys}.ts`, `${Ys}.js`])
        if (Xs in xs && !(0, fs.j)(Xs)) return Xs
    }

    function Es(ss) {
      const ds = new Set,
        xs = (0, Bs.c)(ss);
      if (!xs) return [];
      const fs = [xs],
        Gs = new Set;
      for (; fs.length > 0;) {
        const xs = fs.pop();
        if (!xs || Gs.has(xs)) continue;
        Gs.add(xs);
        const Es = Ys().createSourceFile(xs, ss[xs], Ys().ScriptTarget.Latest, !1),
          qs = Es => {
            const Ns = Xs(Es),
              Ks = Ns ? (0, Bs.r)(Ns) : null;
            if (Ks) ds.add(Ks);
            else if (Ns) {
              const ds = rs(xs, Ns, ss);
              ds && !Gs.has(ds) && fs.push(ds)
            }
            Ys().forEachChild(Es, qs)
          };
        qs(Es)
      }
      return [...ds].sort()
    }
  },
  56203: ss => {
    function ds(ss) {
      var ds = new Error("Cannot find module '" + ss + "'");
      throw ds.code = "MODULE_NOT_FOUND", ds
    }
    ds.keys = () => [], ds.resolve = ds, ds.id = 56203, ss.exports = ds
  },
  56187: () => {},
  56178: () => {},
  56206: () => {},
  56184: () => {},
  56180: () => {},
  56169: () => {},
  56195: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);