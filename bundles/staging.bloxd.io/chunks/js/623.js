export const id = 623;
export const ids = [623];
export const modules = {
  54865: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      collectImportedWorldCodePluginNames: () => Sx
    });
    var rx = Ox(3629),
      Kx = Ox(39203),
      hx = Ox(54795),
      cx = Ox.n(hx);

    function Jx(xx) {
      return cx().isImportDeclaration(xx) && cx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
        const Hx = xx.importClause;
        if (!Hx) return !0;
        if (Hx.isTypeOnly) return !1;
        const Ox = Hx.namedBindings;
        return !(Ox && !cx().isNamespaceImport(Ox)) || !!Hx.name || Ox.elements.some((xx => !xx.isTypeOnly))
      }(xx) || cx().isExportDeclaration(xx) && xx.moduleSpecifier && cx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
        return !xx.isTypeOnly && (!xx.exportClause || !cx().isNamedExports(xx.exportClause) || 0 === xx.exportClause.elements.length || xx.exportClause.elements.some((xx => !xx.isTypeOnly)))
      }(xx) ? xx.moduleSpecifier.text : cx().isImportEqualsDeclaration(xx) && !xx.isTypeOnly && cx().isExternalModuleReference(xx.moduleReference) && xx.moduleReference.expression && cx().isStringLiteral(xx.moduleReference.expression) ? xx.moduleReference.expression.text : cx().isCallExpression(xx) && cx().isIdentifier(xx.expression) && "require" === xx.expression.text && 1 === xx.arguments.length && cx().isStringLiteral(xx.arguments[0]) ? xx.arguments[0].text : void 0
    }

    function tx(xx, Hx, Ox) {
      if (!Hx.startsWith("./") && !Hx.startsWith("../")) return;
      const Kx = ((xx.includes("/") ? xx.slice(0, xx.lastIndexOf("/") + 1) : "") + Hx).split("/"),
        hx = [];
      for (const rx of Kx)
        if ("" !== rx && "." !== rx)
          if (".." !== rx) hx.push(rx);
          else {
            if (0 === hx.length) return;
            hx.pop()
          } const cx = hx.join("/");
      for (const Jx of [cx, `${cx}.ts`, `${cx}.js`])
        if (Jx in Ox && !(0, rx.q)(Jx)) return Jx
    }

    function Sx(xx) {
      const Hx = new Set,
        Ox = (0, Kx.e)(xx);
      if (!Ox) return [];
      const rx = [Ox],
        hx = new Set;
      for (; rx.length > 0;) {
        const Ox = rx.pop();
        if (!Ox || hx.has(Ox)) continue;
        hx.add(Ox);
        const Sx = cx().createSourceFile(Ox, xx[Ox], cx().ScriptTarget.Latest, !1),
          Dx = Sx => {
            const ox = Jx(Sx),
              ix = ox ? (0, Kx.t)(ox) : null;
            if (ix) Hx.add(ix);
            else if (ox) {
              const Hx = tx(Ox, ox, xx);
              Hx && !hx.has(Hx) && rx.push(Hx)
            }
            cx().forEachChild(Sx, Dx)
          };
        Dx(Sx)
      }
      return [...Hx].sort()
    }
  },
  54829: xx => {
    function Hx(xx) {
      var Hx = new Error("Cannot find module '" + xx + "'");
      throw Hx.code = "MODULE_NOT_FOUND", Hx
    }
    Hx.keys = () => [], Hx.resolve = Hx, Hx.id = 54829, xx.exports = Hx
  },
  54819: () => {},
  54807: () => {},
  54836: () => {},
  54813: () => {},
  54810: () => {},
  54800: () => {},
  54824: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);