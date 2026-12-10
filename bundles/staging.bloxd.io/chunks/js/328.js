export const id = 328;
export const ids = [328];
export const modules = {
  53623: (ff, tf, If) => {
    If.d(tf, {
      collectImportedWorldCodePluginNames: () => df
    });
    var bf = If(3950),
      ef = If(40671),
      Lf = If(53353),
      nf = If.n(Lf);

    function Ef(ff) {
      return nf().isImportDeclaration(ff) && nf().isStringLiteral(ff.moduleSpecifier) && function(ff) {
        const tf = ff.importClause;
        if (!tf) return !0;
        if (tf.isTypeOnly) return !1;
        const If = tf.namedBindings;
        return !(If && !nf().isNamespaceImport(If)) || !!tf.name || If.elements.some((ff => !ff.isTypeOnly))
      }(ff) || nf().isExportDeclaration(ff) && ff.moduleSpecifier && nf().isStringLiteral(ff.moduleSpecifier) && function(ff) {
        return !ff.isTypeOnly && (!ff.exportClause || !nf().isNamedExports(ff.exportClause) || 0 === ff.exportClause.elements.length || ff.exportClause.elements.some((ff => !ff.isTypeOnly)))
      }(ff) ? ff.moduleSpecifier.text : nf().isImportEqualsDeclaration(ff) && !ff.isTypeOnly && nf().isExternalModuleReference(ff.moduleReference) && ff.moduleReference.expression && nf().isStringLiteral(ff.moduleReference.expression) ? ff.moduleReference.expression.text : nf().isCallExpression(ff) && nf().isIdentifier(ff.expression) && "require" === ff.expression.text && 1 === ff.arguments.length && nf().isStringLiteral(ff.arguments[0]) ? ff.arguments[0].text : void 0
    }

    function af(ff, tf, If) {
      if (!tf.startsWith("./") && !tf.startsWith("../")) return;
      const ef = ((ff.includes("/") ? ff.slice(0, ff.lastIndexOf("/") + 1) : "") + tf).split("/"),
        Lf = [];
      for (const bf of ef)
        if ("" !== bf && "." !== bf)
          if (".." !== bf) Lf.push(bf);
          else {
            if (0 === Lf.length) return;
            Lf.pop()
          } const nf = Lf.join("/");
      for (const Ef of [nf, `${nf}.ts`, `${nf}.js`])
        if (Ef in If && !(0, bf.m)(Ef)) return Ef
    }

    function df(ff) {
      const tf = new Set,
        If = (0, ef.c)(ff);
      if (!If) return [];
      const bf = [If],
        Lf = new Set;
      for (; bf.length > 0;) {
        const If = bf.pop();
        if (!If || Lf.has(If)) continue;
        Lf.add(If);
        const df = nf().createSourceFile(If, ff[If], nf().ScriptTarget.Latest, !1),
          sf = df => {
            const Df = Ef(df),
              zf = Df ? (0, ef.v)(Df) : null;
            if (zf) tf.add(zf);
            else if (Df) {
              const tf = af(If, Df, ff);
              tf && !Lf.has(tf) && bf.push(tf)
            }
            nf().forEachChild(df, sf)
          };
        sf(df)
      }
      return [...tf].sort()
    }
  },
  53397: ff => {
    function tf(ff) {
      var tf = new Error("Cannot find module '" + ff + "'");
      throw tf.code = "MODULE_NOT_FOUND", tf
    }
    tf.keys = () => [], tf.resolve = tf, tf.id = 53397, ff.exports = tf
  },
  53387: () => {},
  53369: () => {},
  53406: () => {},
  53384: () => {},
  53377: () => {},
  53360: () => {},
  53393: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);