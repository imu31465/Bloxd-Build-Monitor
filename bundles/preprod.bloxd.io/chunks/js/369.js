export const id = 369;
export const ids = [369];
export const modules = {
  55815: (DD, JD, FD) => {
    FD.d(JD, {
      collectImportedWorldCodePluginNames: () => pD
    });
    var kD = FD(4147),
      sD = FD(42287),
      UD = FD(55543),
      xD = FD.n(UD);

    function dD(DD) {
      return xD().isImportDeclaration(DD) && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
        const JD = DD.importClause;
        if (!JD) return !0;
        if (JD.isTypeOnly) return !1;
        const FD = JD.namedBindings;
        return !(FD && !xD().isNamespaceImport(FD)) || !!JD.name || FD.elements.some((DD => !DD.isTypeOnly))
      }(DD) || xD().isExportDeclaration(DD) && DD.moduleSpecifier && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
        return !DD.isTypeOnly && (!DD.exportClause || !xD().isNamedExports(DD.exportClause) || 0 === DD.exportClause.elements.length || DD.exportClause.elements.some((DD => !DD.isTypeOnly)))
      }(DD) ? DD.moduleSpecifier.text : xD().isImportEqualsDeclaration(DD) && !DD.isTypeOnly && xD().isExternalModuleReference(DD.moduleReference) && DD.moduleReference.expression && xD().isStringLiteral(DD.moduleReference.expression) ? DD.moduleReference.expression.text : xD().isCallExpression(DD) && xD().isIdentifier(DD.expression) && "require" === DD.expression.text && 1 === DD.arguments.length && xD().isStringLiteral(DD.arguments[0]) ? DD.arguments[0].text : void 0
    }

    function uD(DD, JD, FD) {
      if (!JD.startsWith("./") && !JD.startsWith("../")) return;
      const sD = ((DD.includes("/") ? DD.slice(0, DD.lastIndexOf("/") + 1) : "") + JD).split("/"),
        UD = [];
      for (const kD of sD)
        if ("" !== kD && "." !== kD)
          if (".." !== kD) UD.push(kD);
          else {
            if (0 === UD.length) return;
            UD.pop()
          } const xD = UD.join("/");
      for (const dD of [xD, `${xD}.ts`, `${xD}.js`])
        if (dD in FD && !(0, kD.l)(dD)) return dD
    }

    function pD(DD) {
      const JD = new Set,
        FD = (0, sD.c)(DD);
      if (!FD) return [];
      const kD = [FD],
        UD = new Set;
      for (; kD.length > 0;) {
        const FD = kD.pop();
        if (!FD || UD.has(FD)) continue;
        UD.add(FD);
        const pD = xD().createSourceFile(FD, DD[FD], xD().ScriptTarget.Latest, !1),
          zD = pD => {
            const jD = dD(pD),
              tD = jD ? (0, sD.u)(jD) : null;
            if (tD) JD.add(tD);
            else if (jD) {
              const JD = uD(FD, jD, DD);
              JD && !UD.has(JD) && kD.push(JD)
            }
            xD().forEachChild(pD, zD)
          };
        zD(pD)
      }
      return [...JD].sort()
    }
  },
  55576: DD => {
    function JD(DD) {
      var JD = new Error("Cannot find module '" + DD + "'");
      throw JD.code = "MODULE_NOT_FOUND", JD
    }
    JD.keys = () => [], JD.resolve = JD, JD.id = 55576, DD.exports = JD
  },
  55565: () => {},
  55556: () => {},
  55583: () => {},
  55563: () => {},
  55560: () => {},
  55548: () => {},
  55569: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);