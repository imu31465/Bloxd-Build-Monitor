export const id = 633;
export const ids = [633];
export const modules = {
  55168: (ee, Me, Pe) => {
    Pe.d(Me, {
      collectImportedWorldCodePluginNames: () => ge
    });
    var Be = Pe(3527),
      fe = Pe(39316),
      Ee = Pe(55076),
      Ne = Pe.n(Ee);

    function Qe(ee) {
      return Ne().isImportDeclaration(ee) && Ne().isStringLiteral(ee.moduleSpecifier) && function(ee) {
        const Me = ee.importClause;
        if (!Me) return !0;
        if (Me.isTypeOnly) return !1;
        const Pe = Me.namedBindings;
        return !(Pe && !Ne().isNamespaceImport(Pe)) || !!Me.name || Pe.elements.some((ee => !ee.isTypeOnly))
      }(ee) || Ne().isExportDeclaration(ee) && ee.moduleSpecifier && Ne().isStringLiteral(ee.moduleSpecifier) && function(ee) {
        return !ee.isTypeOnly && (!ee.exportClause || !Ne().isNamedExports(ee.exportClause) || 0 === ee.exportClause.elements.length || ee.exportClause.elements.some((ee => !ee.isTypeOnly)))
      }(ee) ? ee.moduleSpecifier.text : Ne().isImportEqualsDeclaration(ee) && !ee.isTypeOnly && Ne().isExternalModuleReference(ee.moduleReference) && ee.moduleReference.expression && Ne().isStringLiteral(ee.moduleReference.expression) ? ee.moduleReference.expression.text : Ne().isCallExpression(ee) && Ne().isIdentifier(ee.expression) && "require" === ee.expression.text && 1 === ee.arguments.length && Ne().isStringLiteral(ee.arguments[0]) ? ee.arguments[0].text : void 0
    }

    function Fe(ee, Me, Pe) {
      if (!Me.startsWith("./") && !Me.startsWith("../")) return;
      const fe = ((ee.includes("/") ? ee.slice(0, ee.lastIndexOf("/") + 1) : "") + Me).split("/"),
        Ee = [];
      for (const Be of fe)
        if ("" !== Be && "." !== Be)
          if (".." !== Be) Ee.push(Be);
          else {
            if (0 === Ee.length) return;
            Ee.pop()
          } const Ne = Ee.join("/");
      for (const Qe of [Ne, `${Ne}.ts`, `${Ne}.js`])
        if (Qe in Pe && !(0, Be.p)(Qe)) return Qe
    }

    function ge(ee) {
      const Me = new Set,
        Pe = (0, fe.e)(ee);
      if (!Pe) return [];
      const Be = [Pe],
        Ee = new Set;
      for (; Be.length > 0;) {
        const Pe = Be.pop();
        if (!Pe || Ee.has(Pe)) continue;
        Ee.add(Pe);
        const ge = Ne().createSourceFile(Pe, ee[Pe], Ne().ScriptTarget.Latest, !1),
          Ue = ge => {
            const Ke = Qe(ge),
              ke = Ke ? (0, fe.x)(Ke) : null;
            if (ke) Me.add(ke);
            else if (Ke) {
              const Me = Fe(Pe, Ke, ee);
              Me && !Ee.has(Me) && Be.push(Me)
            }
            Ne().forEachChild(ge, Ue)
          };
        Ue(ge)
      }
      return [...Me].sort()
    }
  },
  55108: ee => {
    function Me(ee) {
      var Me = new Error("Cannot find module '" + ee + "'");
      throw Me.code = "MODULE_NOT_FOUND", Me
    }
    Me.keys = () => [], Me.resolve = Me, Me.id = 55108, ee.exports = Me
  },
  55099: () => {},
  55087: () => {},
  55117: () => {},
  55091: () => {},
  55089: () => {},
  55079: () => {},
  55101: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);