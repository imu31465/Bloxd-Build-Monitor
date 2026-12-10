export const id = 326;
export const ids = [326];
export const modules = {
  53340: (ff, tf, If) => {
    function bf() {
      return bf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If)({}).hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, bf.apply(null, arguments)
    }
    If.d(tf, {
      b: () => zf,
      f: () => Ef
    });
    var ef = !1;
    try {
      ef = "undefined" !== typeof localStorage
    } catch (Xf) {}
    var Lf = "undefined" !== typeof process,
      nf = ef && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Lf && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ff) {
        return ""
      };

    function Ef(ff, tf, If, ef, Lf) {
      void 0 === ef && (ef = {});
      var nf = bf({}, sf(If), ef),
        Ef = function(ff, tf, If, ef, Lf) {
          var nf = [].concat(tf),
            Ef = uf(ff, If, ef),
            af = Ef.compilerHost,
            df = Ef.updateFile,
            sf = Ef.deleteFile,
            Df = new Map,
            zf = 0,
            Xf = bf({}, af, {
              getProjectVersion: function() {
                return zf.toString()
              },
              getCompilationSettings: function() {
                return If
              },
              getCustomTransformers: function() {
                return Lf
              },
              getScriptFileNames: function() {
                return nf.slice()
              },
              getScriptSnapshot: function(tf) {
                var If = ff.readFile(tf);
                if (If && "string" === typeof If) return ef.ScriptSnapshot.fromString(If)
              },
              getScriptVersion: function(ff) {
                return Df.get(ff) || "0"
              },
              writeFile: ff.writeFile
            }),
            of = {
              languageServiceHost: Xf,
              updateFile: function(ff) {
                zf++, Df.set(ff.fileName, zf.toString()), nf.includes(ff.fileName) || nf.push(ff.fileName), df(ff)
              },
              deleteFile: function(ff) {
                zf++, Df.set(ff.fileName, zf.toString());
                var tf = nf.indexOf(ff.fileName); - 1 !== tf && nf.splice(tf, 1), sf(ff)
              }
            };
          return of
        }(ff, tf, nf, If, Lf),
        af = Ef.languageServiceHost,
        df = Ef.updateFile,
        Df = Ef.deleteFile,
        zf = If.createLanguageService(af),
        Xf = zf.getCompilerOptionsDiagnostics();
      if (Xf.length) {
        var of = uf(ff, ef, If);
        throw new Error(If.formatDiagnostics(Xf, of.compilerHost))
      }
      return {
        name: "vfs",
        sys: ff,
        languageService: zf,
        getSourceFile: function(ff) {
          var tf;
          return null == (tf = zf.getProgram()) ? void 0 : tf.getSourceFile(ff)
        },
        createFile: function(ff, tf) {
          df(If.createSourceFile(ff, tf, nf.target, !1))
        },
        updateFile: function(ff, tf, bf) {
          var ef = zf.getProgram().getSourceFile(ff);
          if (!ef) throw new Error("Did not find a source file for " + ff);
          var Lf = ef.text,
            nf = null != bf ? bf : If.createTextSpan(0, Lf.length),
            Ef = Lf.slice(0, nf.start) + tf + Lf.slice(nf.start + nf.length),
            af = If.updateSourceFile(ef, Ef, {
              span: nf,
              newLength: tf.length
            });
          df(af)
        },
        deleteFile: function(ff) {
          var tf = zf.getProgram().getSourceFile(ff);
          tf && Df(tf)
        }
      }
    }

    function af(ff) {
      throw new Error("Method '" + ff + "' is not implemented.")
    }

    function df(ff, tf) {
      return function() {
        for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        var Lf = tf.apply(void 0, bf),
          Ef = "string" === typeof Lf ? Lf.slice(0, 80) + "..." : Lf;
        return nf.apply(void 0, ["> " + ff].concat(bf)), nf("< " + Ef), Lf
      }
    }
    var sf = function(ff) {
        return bf({}, ff.getDefaultCompilerOptions(), {
          jsx: ff.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ff.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ff.versionMajorMinor && Number(ff.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ff.ModuleResolutionKind.NodeJs
        })
      },
      Df = function(ff) {
        return ff.replace("/", "/lib.").toLowerCase()
      };

    function zf(ff) {
      return {
        args: [],
        createDirectory: function() {
          return af("createDirectory")
        },
        directoryExists: df("directoryExists", (function(tf) {
          return Array.from(ff.keys()).some((function(ff) {
            return ff.startsWith(tf)
          }))
        })),
        exit: function() {
          return af("exit")
        },
        fileExists: df("fileExists", (function(tf) {
          return ff.has(tf) || ff.has(Df(tf))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return af("getExecutingFilePath")
        },
        readDirectory: df("readDirectory", (function(tf) {
          return "/" === tf ? Array.from(ff.keys()) : []
        })),
        readFile: df("readFile", (function(tf) {
          var If;
          return null != (If = ff.get(tf)) ? If : ff.get(Df(tf))
        })),
        resolvePath: function(ff) {
          return ff
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return af("write")
        },
        writeFile: function(tf, If) {
          ff.set(tf, If)
        },
        deleteFile: function(tf) {
          ff.delete(tf)
        }
      }
    }

    function uf(ff, tf, If) {
      var ef = new Map;
      return {
        compilerHost: bf({}, ff, {
          getCanonicalFileName: function(ff) {
            return ff
          },
          getDefaultLibFileName: function() {
            return "/" + If.getDefaultLibFileName(tf)
          },
          getNewLine: function() {
            return ff.newLine
          },
          getSourceFile: function(bf, Lf) {
            var nf, Ef;
            return ef.get(bf) || (Ef = If.createSourceFile(bf, ff.readFile(bf), null != (nf = null != Lf ? Lf : tf.target) ? nf : sf(If).target, !1), ef.set(Ef.fileName, Ef), Ef)
          },
          useCaseSensitiveFileNames: function() {
            return ff.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(tf) {
          var If = ef.has(tf.fileName);
          return ff.writeFile(tf.fileName, tf.text), ef.set(tf.fileName, tf), If
        },
        deleteFile: function(tf) {
          var If = ef.has(tf.fileName);
          return ef.delete(tf.fileName), ff.deleteFile(tf.fileName), If
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);