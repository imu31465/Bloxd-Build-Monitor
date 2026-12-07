export const id = 660;
export const ids = [660];
export const modules = {
  56936: (xx, px, gx) => {
    gx.d(px, {
      collectImportedWorldCodePluginNames: () => zx
    });
    var Zx = gx(3874),
      Px = gx(40395),
      Ux = gx(56680),
      bx = gx.n(Ux);

    function Fx(xx) {
      return bx().isImportDeclaration(xx) && bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
        const px = xx.importClause;
        if (!px) return !0;
        if (px.isTypeOnly) return !1;
        const gx = px.namedBindings;
        return !(gx && !bx().isNamespaceImport(gx)) || !!px.name || gx.elements.some((xx => !xx.isTypeOnly))
      }(xx) || bx().isExportDeclaration(xx) && xx.moduleSpecifier && bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
        return !xx.isTypeOnly && (!xx.exportClause || !bx().isNamedExports(xx.exportClause) || 0 === xx.exportClause.elements.length || xx.exportClause.elements.some((xx => !xx.isTypeOnly)))
      }(xx) ? xx.moduleSpecifier.text : bx().isImportEqualsDeclaration(xx) && !xx.isTypeOnly && bx().isExternalModuleReference(xx.moduleReference) && xx.moduleReference.expression && bx().isStringLiteral(xx.moduleReference.expression) ? xx.moduleReference.expression.text : bx().isCallExpression(xx) && bx().isIdentifier(xx.expression) && "require" === xx.expression.text && 1 === xx.arguments.length && bx().isStringLiteral(xx.arguments[0]) ? xx.arguments[0].text : void 0
    }

    function fx(xx, px, gx) {
      if (!px.startsWith("./") && !px.startsWith("../")) return;
      const Px = ((xx.includes("/") ? xx.slice(0, xx.lastIndexOf("/") + 1) : "") + px).split("/"),
        Ux = [];
      for (const Zx of Px)
        if ("" !== Zx && "." !== Zx)
          if (".." !== Zx) Ux.push(Zx);
          else {
            if (0 === Ux.length) return;
            Ux.pop()
          } const bx = Ux.join("/");
      for (const Fx of [bx, `${bx}.ts`, `${bx}.js`])
        if (Fx in gx && !(0, Zx.r)(Fx)) return Fx
    }

    function zx(xx) {
      const px = new Set,
        gx = (0, Px.d)(xx);
      if (!gx) return [];
      const Zx = [gx],
        Ux = new Set;
      for (; Zx.length > 0;) {
        const gx = Zx.pop();
        if (!gx || Ux.has(gx)) continue;
        Ux.add(gx);
        const zx = bx().createSourceFile(gx, xx[gx], bx().ScriptTarget.Latest, !1),
          kx = zx => {
            const sx = Fx(zx),
              ax = sx ? (0, Px.v)(sx) : null;
            if (ax) px.add(ax);
            else if (sx) {
              const px = fx(gx, sx, xx);
              px && !Ux.has(px) && Zx.push(px)
            }
            bx().forEachChild(zx, kx)
          };
        kx(zx)
      }
      return [...px].sort()
    }
  },
  56719: xx => {
    function px(xx) {
      var px = new Error("Cannot find module '" + xx + "'");
      throw px.code = "MODULE_NOT_FOUND", px
    }
    px.keys = () => [], px.resolve = px, px.id = 56719, xx.exports = px
  },
  56710: () => {},
  56691: () => {},
  56728: () => {},
  56702: () => {},
  56699: () => {},
  56686: () => {},
  56715: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);