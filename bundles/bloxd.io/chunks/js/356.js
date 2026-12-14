export const id = 356;
export const ids = [356];
export const modules = {
  55161: (YY, QY, bY) => {
    bY.d(QY, {
      collectImportedWorldCodePluginNames: () => yY
    });
    var lY = bY(4151),
      HY = bY(41899),
      vY = bY(54896),
      qY = bY.n(vY);

    function BY(YY) {
      return qY().isImportDeclaration(YY) && qY().isStringLiteral(YY.moduleSpecifier) && function(YY) {
        const QY = YY.importClause;
        if (!QY) return !0;
        if (QY.isTypeOnly) return !1;
        const bY = QY.namedBindings;
        return !(bY && !qY().isNamespaceImport(bY)) || !!QY.name || bY.elements.some((YY => !YY.isTypeOnly))
      }(YY) || qY().isExportDeclaration(YY) && YY.moduleSpecifier && qY().isStringLiteral(YY.moduleSpecifier) && function(YY) {
        return !YY.isTypeOnly && (!YY.exportClause || !qY().isNamedExports(YY.exportClause) || 0 === YY.exportClause.elements.length || YY.exportClause.elements.some((YY => !YY.isTypeOnly)))
      }(YY) ? YY.moduleSpecifier.text : qY().isImportEqualsDeclaration(YY) && !YY.isTypeOnly && qY().isExternalModuleReference(YY.moduleReference) && YY.moduleReference.expression && qY().isStringLiteral(YY.moduleReference.expression) ? YY.moduleReference.expression.text : qY().isCallExpression(YY) && qY().isIdentifier(YY.expression) && "require" === YY.expression.text && 1 === YY.arguments.length && qY().isStringLiteral(YY.arguments[0]) ? YY.arguments[0].text : void 0
    }

    function VY(YY, QY, bY) {
      if (!QY.startsWith("./") && !QY.startsWith("../")) return;
      const HY = ((YY.includes("/") ? YY.slice(0, YY.lastIndexOf("/") + 1) : "") + QY).split("/"),
        vY = [];
      for (const lY of HY)
        if ("" !== lY && "." !== lY)
          if (".." !== lY) vY.push(lY);
          else {
            if (0 === vY.length) return;
            vY.pop()
          } const qY = vY.join("/");
      for (const BY of [qY, `${qY}.ts`, `${qY}.js`])
        if (BY in bY && !(0, lY.i)(BY)) return BY
    }

    function yY(YY) {
      const QY = new Set,
        bY = (0, HY.b)(YY);
      if (!bY) return [];
      const lY = [bY],
        vY = new Set;
      for (; lY.length > 0;) {
        const bY = lY.pop();
        if (!bY || vY.has(bY)) continue;
        vY.add(bY);
        const yY = qY().createSourceFile(bY, YY[bY], qY().ScriptTarget.Latest, !1),
          pY = yY => {
            const ZY = BY(yY),
              fY = ZY ? (0, HY.p)(ZY) : null;
            if (fY) QY.add(fY);
            else if (ZY) {
              const QY = VY(bY, ZY, YY);
              QY && !vY.has(QY) && lY.push(QY)
            }
            qY().forEachChild(yY, pY)
          };
        pY(yY)
      }
      return [...QY].sort()
    }
  },
  54931: YY => {
    function QY(YY) {
      var QY = new Error("Cannot find module '" + YY + "'");
      throw QY.code = "MODULE_NOT_FOUND", QY
    }
    QY.keys = () => [], QY.resolve = QY, QY.id = 54931, YY.exports = QY
  },
  54922: () => {},
  54910: () => {},
  54936: () => {},
  54920: () => {},
  54918: () => {},
  54902: () => {},
  54926: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);