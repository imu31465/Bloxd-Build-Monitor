export const id = 619;
export const ids = [619];
export const modules = {
  53867: (tt, jt, bt) => {
    bt.d(jt, {
      collectImportedWorldCodePluginNames: () => Ct
    });
    var dt = bt(3361),
      qt = bt(38311),
      Kt = bt(53809),
      Wt = bt.n(Kt);

    function Dt(tt) {
      return Wt().isImportDeclaration(tt) && Wt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
        const jt = tt.importClause;
        if (!jt) return !0;
        if (jt.isTypeOnly) return !1;
        const bt = jt.namedBindings;
        return !(bt && !Wt().isNamespaceImport(bt)) || !!jt.name || bt.elements.some((tt => !tt.isTypeOnly))
      }(tt) || Wt().isExportDeclaration(tt) && tt.moduleSpecifier && Wt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
        return !tt.isTypeOnly && (!tt.exportClause || !Wt().isNamedExports(tt.exportClause) || 0 === tt.exportClause.elements.length || tt.exportClause.elements.some((tt => !tt.isTypeOnly)))
      }(tt) ? tt.moduleSpecifier.text : Wt().isImportEqualsDeclaration(tt) && !tt.isTypeOnly && Wt().isExternalModuleReference(tt.moduleReference) && tt.moduleReference.expression && Wt().isStringLiteral(tt.moduleReference.expression) ? tt.moduleReference.expression.text : Wt().isCallExpression(tt) && Wt().isIdentifier(tt.expression) && "require" === tt.expression.text && 1 === tt.arguments.length && Wt().isStringLiteral(tt.arguments[0]) ? tt.arguments[0].text : void 0
    }

    function Qt(tt, jt, bt) {
      if (!jt.startsWith("./") && !jt.startsWith("../")) return;
      const qt = ((tt.includes("/") ? tt.slice(0, tt.lastIndexOf("/") + 1) : "") + jt).split("/"),
        Kt = [];
      for (const dt of qt)
        if ("" !== dt && "." !== dt)
          if (".." !== dt) Kt.push(dt);
          else {
            if (0 === Kt.length) return;
            Kt.pop()
          } const Wt = Kt.join("/");
      for (const Dt of [Wt, `${Wt}.ts`, `${Wt}.js`])
        if (Dt in bt && !(0, dt.q)(Dt)) return Dt
    }

    function Ct(tt) {
      const jt = new Set,
        bt = (0, qt.c)(tt);
      if (!bt) return [];
      const dt = [bt],
        Kt = new Set;
      for (; dt.length > 0;) {
        const bt = dt.pop();
        if (!bt || Kt.has(bt)) continue;
        Kt.add(bt);
        const Ct = Wt().createSourceFile(bt, tt[bt], Wt().ScriptTarget.Latest, !1),
          Jt = Ct => {
            const Vt = Dt(Ct),
              pt = Vt ? (0, qt.p)(Vt) : null;
            if (pt) jt.add(pt);
            else if (Vt) {
              const jt = Qt(bt, Vt, tt);
              jt && !Kt.has(jt) && dt.push(jt)
            }
            Wt().forEachChild(Ct, Jt)
          };
        Jt(Ct)
      }
      return [...jt].sort()
    }
  },
  53839: tt => {
    function jt(tt) {
      var jt = new Error("Cannot find module '" + tt + "'");
      throw jt.code = "MODULE_NOT_FOUND", jt
    }
    jt.keys = () => [], jt.resolve = jt, jt.id = 53839, tt.exports = jt
  },
  53828: () => {},
  53813: () => {},
  53841: () => {},
  53822: () => {},
  53816: () => {},
  53811: () => {},
  53832: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);