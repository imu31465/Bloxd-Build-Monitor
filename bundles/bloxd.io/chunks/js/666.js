export const id = 666;
export const ids = [666];
export const modules = {
  57677: (tt, pt, ht) => {
    ht.d(pt, {
      collectImportedWorldCodePluginNames: () => et
    });
    var Lt = ht(3939),
      Rt = ht(40971),
      At = ht(57432),
      bt = ht.n(At);

    function Ut(tt) {
      return bt().isImportDeclaration(tt) && bt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
        const pt = tt.importClause;
        if (!pt) return !0;
        if (pt.isTypeOnly) return !1;
        const ht = pt.namedBindings;
        return !(ht && !bt().isNamespaceImport(ht)) || !!pt.name || ht.elements.some((tt => !tt.isTypeOnly))
      }(tt) || bt().isExportDeclaration(tt) && tt.moduleSpecifier && bt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
        return !tt.isTypeOnly && (!tt.exportClause || !bt().isNamedExports(tt.exportClause) || 0 === tt.exportClause.elements.length || tt.exportClause.elements.some((tt => !tt.isTypeOnly)))
      }(tt) ? tt.moduleSpecifier.text : bt().isImportEqualsDeclaration(tt) && !tt.isTypeOnly && bt().isExternalModuleReference(tt.moduleReference) && tt.moduleReference.expression && bt().isStringLiteral(tt.moduleReference.expression) ? tt.moduleReference.expression.text : bt().isCallExpression(tt) && bt().isIdentifier(tt.expression) && "require" === tt.expression.text && 1 === tt.arguments.length && bt().isStringLiteral(tt.arguments[0]) ? tt.arguments[0].text : void 0
    }

    function Gt(tt, pt, ht) {
      if (!pt.startsWith("./") && !pt.startsWith("../")) return;
      const Rt = ((tt.includes("/") ? tt.slice(0, tt.lastIndexOf("/") + 1) : "") + pt).split("/"),
        At = [];
      for (const Lt of Rt)
        if ("" !== Lt && "." !== Lt)
          if (".." !== Lt) At.push(Lt);
          else {
            if (0 === At.length) return;
            At.pop()
          } const bt = At.join("/");
      for (const Ut of [bt, `${bt}.ts`, `${bt}.js`])
        if (Ut in ht && !(0, Lt.m)(Ut)) return Ut
    }

    function et(tt) {
      const pt = new Set,
        ht = (0, Rt.b)(tt);
      if (!ht) return [];
      const Lt = [ht],
        At = new Set;
      for (; Lt.length > 0;) {
        const ht = Lt.pop();
        if (!ht || At.has(ht)) continue;
        At.add(ht);
        const et = bt().createSourceFile(ht, tt[ht], bt().ScriptTarget.Latest, !1),
          kt = et => {
            const mt = Ut(et),
              Tt = mt ? (0, Rt.m)(mt) : null;
            if (Tt) pt.add(Tt);
            else if (mt) {
              const pt = Gt(ht, mt, tt);
              pt && !At.has(pt) && Lt.push(pt)
            }
            bt().forEachChild(et, kt)
          };
        kt(et)
      }
      return [...pt].sort()
    }
  },
  57462: tt => {
    function pt(tt) {
      var pt = new Error("Cannot find module '" + tt + "'");
      throw pt.code = "MODULE_NOT_FOUND", pt
    }
    pt.keys = () => [], pt.resolve = pt, pt.id = 57462, tt.exports = pt
  },
  57448: () => {},
  57440: () => {},
  57466: () => {},
  57446: () => {},
  57444: () => {},
  57438: () => {},
  57457: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);