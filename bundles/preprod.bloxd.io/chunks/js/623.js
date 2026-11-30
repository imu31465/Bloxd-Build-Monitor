export const id = 623;
export const ids = [623];
export const modules = {
  54350: (CC, DC, lC) => {
    lC.d(DC, {
      collectImportedWorldCodePluginNames: () => vC
    });
    var oC = lC(3559),
      aC = lC(38913),
      PC = lC(54276),
      AC = lC.n(PC);

    function KC(CC) {
      return AC().isImportDeclaration(CC) && AC().isStringLiteral(CC.moduleSpecifier) && function(CC) {
        const DC = CC.importClause;
        if (!DC) return !0;
        if (DC.isTypeOnly) return !1;
        const lC = DC.namedBindings;
        return !(lC && !AC().isNamespaceImport(lC)) || !!DC.name || lC.elements.some((CC => !CC.isTypeOnly))
      }(CC) || AC().isExportDeclaration(CC) && CC.moduleSpecifier && AC().isStringLiteral(CC.moduleSpecifier) && function(CC) {
        return !CC.isTypeOnly && (!CC.exportClause || !AC().isNamedExports(CC.exportClause) || 0 === CC.exportClause.elements.length || CC.exportClause.elements.some((CC => !CC.isTypeOnly)))
      }(CC) ? CC.moduleSpecifier.text : AC().isImportEqualsDeclaration(CC) && !CC.isTypeOnly && AC().isExternalModuleReference(CC.moduleReference) && CC.moduleReference.expression && AC().isStringLiteral(CC.moduleReference.expression) ? CC.moduleReference.expression.text : AC().isCallExpression(CC) && AC().isIdentifier(CC.expression) && "require" === CC.expression.text && 1 === CC.arguments.length && AC().isStringLiteral(CC.arguments[0]) ? CC.arguments[0].text : void 0
    }

    function LC(CC, DC, lC) {
      if (!DC.startsWith("./") && !DC.startsWith("../")) return;
      const aC = ((CC.includes("/") ? CC.slice(0, CC.lastIndexOf("/") + 1) : "") + DC).split("/"),
        PC = [];
      for (const oC of aC)
        if ("" !== oC && "." !== oC)
          if (".." !== oC) PC.push(oC);
          else {
            if (0 === PC.length) return;
            PC.pop()
          } const AC = PC.join("/");
      for (const KC of [AC, `${AC}.ts`, `${AC}.js`])
        if (KC in lC && !(0, oC.k)(KC)) return KC
    }

    function vC(CC) {
      const DC = new Set,
        lC = (0, aC.c)(CC);
      if (!lC) return [];
      const oC = [lC],
        PC = new Set;
      for (; oC.length > 0;) {
        const lC = oC.pop();
        if (!lC || PC.has(lC)) continue;
        PC.add(lC);
        const vC = AC().createSourceFile(lC, CC[lC], AC().ScriptTarget.Latest, !1),
          bC = vC => {
            const cC = KC(vC),
              hC = cC ? (0, aC.r)(cC) : null;
            if (hC) DC.add(hC);
            else if (cC) {
              const DC = LC(lC, cC, CC);
              DC && !PC.has(DC) && oC.push(DC)
            }
            AC().forEachChild(vC, bC)
          };
        bC(vC)
      }
      return [...DC].sort()
    }
  },
  54309: CC => {
    function DC(CC) {
      var DC = new Error("Cannot find module '" + CC + "'");
      throw DC.code = "MODULE_NOT_FOUND", DC
    }
    DC.keys = () => [], DC.resolve = DC, DC.id = 54309, CC.exports = DC
  },
  54300: () => {},
  54282: () => {},
  54318: () => {},
  54292: () => {},
  54284: () => {},
  54279: () => {},
  54305: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);