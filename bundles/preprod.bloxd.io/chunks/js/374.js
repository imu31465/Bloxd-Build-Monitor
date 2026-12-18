export const id = 374;
export const ids = [374];
export const modules = {
  55434: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      collectImportedWorldCodePluginNames: () => se
    });
    var Me = Ne(4256),
      qe = Ne(42204),
      ye = Ne(55151),
      Ye = Ne.n(ye);

    function te(ee) {
      return Ye().isImportDeclaration(ee) && Ye().isStringLiteral(ee.moduleSpecifier) && function(ee) {
        const Pe = ee.importClause;
        if (!Pe) return !0;
        if (Pe.isTypeOnly) return !1;
        const Ne = Pe.namedBindings;
        return !(Ne && !Ye().isNamespaceImport(Ne)) || !!Pe.name || Ne.elements.some((ee => !ee.isTypeOnly))
      }(ee) || Ye().isExportDeclaration(ee) && ee.moduleSpecifier && Ye().isStringLiteral(ee.moduleSpecifier) && function(ee) {
        return !ee.isTypeOnly && (!ee.exportClause || !Ye().isNamedExports(ee.exportClause) || 0 === ee.exportClause.elements.length || ee.exportClause.elements.some((ee => !ee.isTypeOnly)))
      }(ee) ? ee.moduleSpecifier.text : Ye().isImportEqualsDeclaration(ee) && !ee.isTypeOnly && Ye().isExternalModuleReference(ee.moduleReference) && ee.moduleReference.expression && Ye().isStringLiteral(ee.moduleReference.expression) ? ee.moduleReference.expression.text : Ye().isCallExpression(ee) && Ye().isIdentifier(ee.expression) && "require" === ee.expression.text && 1 === ee.arguments.length && Ye().isStringLiteral(ee.arguments[0]) ? ee.arguments[0].text : void 0
    }

    function le(ee, Pe, Ne) {
      if (!Pe.startsWith("./") && !Pe.startsWith("../")) return;
      const qe = ((ee.includes("/") ? ee.slice(0, ee.lastIndexOf("/") + 1) : "") + Pe).split("/"),
        ye = [];
      for (const Me of qe)
        if ("" !== Me && "." !== Me)
          if (".." !== Me) ye.push(Me);
          else {
            if (0 === ye.length) return;
            ye.pop()
          } const Ye = ye.join("/");
      for (const te of [Ye, `${Ye}.ts`, `${Ye}.js`])
        if (te in Ne && !(0, Me.n)(te)) return te
    }

    function se(ee) {
      const Pe = new Set,
        Ne = (0, qe.e)(ee);
      if (!Ne) return [];
      const Me = [Ne],
        ye = new Set;
      for (; Me.length > 0;) {
        const Ne = Me.pop();
        if (!Ne || ye.has(Ne)) continue;
        ye.add(Ne);
        const se = Ye().createSourceFile(Ne, ee[Ne], Ye().ScriptTarget.Latest, !1),
          Qe = se => {
            const xe = te(se),
              Re = xe ? (0, qe.q)(xe) : null;
            if (Re) Pe.add(Re);
            else if (xe) {
              const Pe = le(Ne, xe, ee);
              Pe && !ye.has(Pe) && Me.push(Pe)
            }
            Ye().forEachChild(se, Qe)
          };
        Qe(se)
      }
      return [...Pe].sort()
    }
  },
  55200: ee => {
    function Pe(ee) {
      var Pe = new Error("Cannot find module '" + ee + "'");
      throw Pe.code = "MODULE_NOT_FOUND", Pe
    }
    Pe.keys = () => [], Pe.resolve = Pe, Pe.id = 55200, ee.exports = Pe
  },
  55189: () => {},
  55169: () => {},
  55207: () => {},
  55180: () => {},
  55177: () => {},
  55160: () => {},
  55192: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);