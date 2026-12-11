export const id = 333;
export const ids = [333];
export const modules = {
  53805: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      collectImportedWorldCodePluginNames: () => cx
    });
    var Kx = Hx(4021),
      rx = Hx(40851),
      vx = Hx(53517),
      Bx = Hx.n(vx);

    function ox(xx) {
      return Bx().isImportDeclaration(xx) && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
        const Ex = xx.importClause;
        if (!Ex) return !0;
        if (Ex.isTypeOnly) return !1;
        const Hx = Ex.namedBindings;
        return !(Hx && !Bx().isNamespaceImport(Hx)) || !!Ex.name || Hx.elements.some((xx => !xx.isTypeOnly))
      }(xx) || Bx().isExportDeclaration(xx) && xx.moduleSpecifier && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
        return !xx.isTypeOnly && (!xx.exportClause || !Bx().isNamedExports(xx.exportClause) || 0 === xx.exportClause.elements.length || xx.exportClause.elements.some((xx => !xx.isTypeOnly)))
      }(xx) ? xx.moduleSpecifier.text : Bx().isImportEqualsDeclaration(xx) && !xx.isTypeOnly && Bx().isExternalModuleReference(xx.moduleReference) && xx.moduleReference.expression && Bx().isStringLiteral(xx.moduleReference.expression) ? xx.moduleReference.expression.text : Bx().isCallExpression(xx) && Bx().isIdentifier(xx.expression) && "require" === xx.expression.text && 1 === xx.arguments.length && Bx().isStringLiteral(xx.arguments[0]) ? xx.arguments[0].text : void 0
    }

    function fx(xx, Ex, Hx) {
      if (!Ex.startsWith("./") && !Ex.startsWith("../")) return;
      const rx = ((xx.includes("/") ? xx.slice(0, xx.lastIndexOf("/") + 1) : "") + Ex).split("/"),
        vx = [];
      for (const Kx of rx)
        if ("" !== Kx && "." !== Kx)
          if (".." !== Kx) vx.push(Kx);
          else {
            if (0 === vx.length) return;
            vx.pop()
          } const Bx = vx.join("/");
      for (const ox of [Bx, `${Bx}.ts`, `${Bx}.js`])
        if (ox in Hx && !(0, Kx.k)(ox)) return ox
    }

    function cx(xx) {
      const Ex = new Set,
        Hx = (0, rx.e)(xx);
      if (!Hx) return [];
      const Kx = [Hx],
        vx = new Set;
      for (; Kx.length > 0;) {
        const Hx = Kx.pop();
        if (!Hx || vx.has(Hx)) continue;
        vx.add(Hx);
        const cx = Bx().createSourceFile(Hx, xx[Hx], Bx().ScriptTarget.Latest, !1),
          Tx = cx => {
            const px = ox(cx),
              hx = px ? (0, rx.r)(px) : null;
            if (hx) Ex.add(hx);
            else if (px) {
              const Ex = fx(Hx, px, xx);
              Ex && !vx.has(Ex) && Kx.push(Ex)
            }
            Bx().forEachChild(cx, Tx)
          };
        Tx(cx)
      }
      return [...Ex].sort()
    }
  },
  53561: xx => {
    function Ex(xx) {
      var Ex = new Error("Cannot find module '" + xx + "'");
      throw Ex.code = "MODULE_NOT_FOUND", Ex
    }
    Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53561, xx.exports = Ex
  },
  53548: () => {},
  53534: () => {},
  53569: () => {},
  53545: () => {},
  53541: () => {},
  53525: () => {},
  53556: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);