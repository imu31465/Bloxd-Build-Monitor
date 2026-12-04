export const id = 652;
export const ids = [652];
export const modules = {
  56430: (ss, Ms, qs) => {
    qs.d(Ms, {
      collectImportedWorldCodePluginNames: () => Fs
    });
    var Ps = qs(3813),
      as = qs(39819),
      Ys = qs(56172),
      bs = qs.n(Ys);

    function gs(ss) {
      return bs().isImportDeclaration(ss) && bs().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        const Ms = ss.importClause;
        if (!Ms) return !0;
        if (Ms.isTypeOnly) return !1;
        const qs = Ms.namedBindings;
        return !(qs && !bs().isNamespaceImport(qs)) || !!Ms.name || qs.elements.some((ss => !ss.isTypeOnly))
      }(ss) || bs().isExportDeclaration(ss) && ss.moduleSpecifier && bs().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        return !ss.isTypeOnly && (!ss.exportClause || !bs().isNamedExports(ss.exportClause) || 0 === ss.exportClause.elements.length || ss.exportClause.elements.some((ss => !ss.isTypeOnly)))
      }(ss) ? ss.moduleSpecifier.text : bs().isImportEqualsDeclaration(ss) && !ss.isTypeOnly && bs().isExternalModuleReference(ss.moduleReference) && ss.moduleReference.expression && bs().isStringLiteral(ss.moduleReference.expression) ? ss.moduleReference.expression.text : bs().isCallExpression(ss) && bs().isIdentifier(ss.expression) && "require" === ss.expression.text && 1 === ss.arguments.length && bs().isStringLiteral(ss.arguments[0]) ? ss.arguments[0].text : void 0
    }

    function vs(ss, Ms, qs) {
      if (!Ms.startsWith("./") && !Ms.startsWith("../")) return;
      const as = ((ss.includes("/") ? ss.slice(0, ss.lastIndexOf("/") + 1) : "") + Ms).split("/"),
        Ys = [];
      for (const Ps of as)
        if ("" !== Ps && "." !== Ps)
          if (".." !== Ps) Ys.push(Ps);
          else {
            if (0 === Ys.length) return;
            Ys.pop()
          } const bs = Ys.join("/");
      for (const gs of [bs, `${bs}.ts`, `${bs}.js`])
        if (gs in qs && !(0, Ps.o)(gs)) return gs
    }

    function Fs(ss) {
      const Ms = new Set,
        qs = (0, as.c)(ss);
      if (!qs) return [];
      const Ps = [qs],
        Ys = new Set;
      for (; Ps.length > 0;) {
        const qs = Ps.pop();
        if (!qs || Ys.has(qs)) continue;
        Ys.add(qs);
        const Fs = bs().createSourceFile(qs, ss[qs], bs().ScriptTarget.Latest, !1),
          zs = Fs => {
            const Xs = gs(Fs),
              ds = Xs ? (0, as.o)(Xs) : null;
            if (ds) Ms.add(ds);
            else if (Xs) {
              const Ms = vs(qs, Xs, ss);
              Ms && !Ys.has(Ms) && Ps.push(Ms)
            }
            bs().forEachChild(Fs, zs)
          };
        zs(Fs)
      }
      return [...Ms].sort()
    }
  },
  56208: ss => {
    function Ms(ss) {
      var Ms = new Error("Cannot find module '" + ss + "'");
      throw Ms.code = "MODULE_NOT_FOUND", Ms
    }
    Ms.keys = () => [], Ms.resolve = Ms, Ms.id = 56208, ss.exports = Ms
  },
  56196: () => {},
  56181: () => {},
  56214: () => {},
  56192: () => {},
  56185: () => {},
  56176: () => {},
  56200: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);