export const id = 662;
export const ids = [662];
export const modules = {
  57325: (ee, Qe, je) => {
    je.d(Qe, {
      collectImportedWorldCodePluginNames: () => re
    });
    var le = je(3881),
      Me = je(40639),
      ae = je(57054),
      Re = je.n(ae);

    function ne(ee) {
      return Re().isImportDeclaration(ee) && Re().isStringLiteral(ee.moduleSpecifier) && function(ee) {
        const Qe = ee.importClause;
        if (!Qe) return !0;
        if (Qe.isTypeOnly) return !1;
        const je = Qe.namedBindings;
        return !(je && !Re().isNamespaceImport(je)) || !!Qe.name || je.elements.some((ee => !ee.isTypeOnly))
      }(ee) || Re().isExportDeclaration(ee) && ee.moduleSpecifier && Re().isStringLiteral(ee.moduleSpecifier) && function(ee) {
        return !ee.isTypeOnly && (!ee.exportClause || !Re().isNamedExports(ee.exportClause) || 0 === ee.exportClause.elements.length || ee.exportClause.elements.some((ee => !ee.isTypeOnly)))
      }(ee) ? ee.moduleSpecifier.text : Re().isImportEqualsDeclaration(ee) && !ee.isTypeOnly && Re().isExternalModuleReference(ee.moduleReference) && ee.moduleReference.expression && Re().isStringLiteral(ee.moduleReference.expression) ? ee.moduleReference.expression.text : Re().isCallExpression(ee) && Re().isIdentifier(ee.expression) && "require" === ee.expression.text && 1 === ee.arguments.length && Re().isStringLiteral(ee.arguments[0]) ? ee.arguments[0].text : void 0
    }

    function Ye(ee, Qe, je) {
      if (!Qe.startsWith("./") && !Qe.startsWith("../")) return;
      const Me = ((ee.includes("/") ? ee.slice(0, ee.lastIndexOf("/") + 1) : "") + Qe).split("/"),
        ae = [];
      for (const le of Me)
        if ("" !== le && "." !== le)
          if (".." !== le) ae.push(le);
          else {
            if (0 === ae.length) return;
            ae.pop()
          } const Re = ae.join("/");
      for (const ne of [Re, `${Re}.ts`, `${Re}.js`])
        if (ne in je && !(0, le.n)(ne)) return ne
    }

    function re(ee) {
      const Qe = new Set,
        je = (0, Me.b)(ee);
      if (!je) return [];
      const le = [je],
        ae = new Set;
      for (; le.length > 0;) {
        const je = le.pop();
        if (!je || ae.has(je)) continue;
        ae.add(je);
        const re = Re().createSourceFile(je, ee[je], Re().ScriptTarget.Latest, !1),
          oe = re => {
            const Ke = ne(re),
              ie = Ke ? (0, Me.t)(Ke) : null;
            if (ie) Qe.add(ie);
            else if (Ke) {
              const Qe = Ye(je, Ke, ee);
              Qe && !ae.has(Qe) && le.push(Qe)
            }
            Re().forEachChild(re, oe)
          };
        oe(re)
      }
      return [...Qe].sort()
    }
  },
  57094: ee => {
    function Qe(ee) {
      var Qe = new Error("Cannot find module '" + ee + "'");
      throw Qe.code = "MODULE_NOT_FOUND", Qe
    }
    Qe.keys = () => [], Qe.resolve = Qe, Qe.id = 57094, ee.exports = Qe
  },
  57084: () => {},
  57070: () => {},
  57101: () => {},
  57079: () => {},
  57074: () => {},
  57061: () => {},
  57091: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);