export const id = 617;
export const ids = [617];
export const modules = {
  53796: (tt, jt, bt) => {
    function dt() {
      return dt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var jt = 1; jt < arguments.length; jt++) {
          var bt = arguments[jt];
          for (var dt in bt)({}).hasOwnProperty.call(bt, dt) && (tt[dt] = bt[dt])
        }
        return tt
      }, dt.apply(null, arguments)
    }
    bt.d(jt, {
      b: () => pt,
      e: () => Dt
    });
    var qt = !1;
    try {
      qt = "undefined" !== typeof localStorage
    } catch (Tt) {}
    var Kt = "undefined" !== typeof process,
      Wt = qt && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Kt && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(tt) {
        return ""
      };

    function Dt(tt, jt, bt, qt, Kt) {
      void 0 === qt && (qt = {});
      var Wt = dt({}, Jt(bt), qt),
        Dt = function(tt, jt, bt, qt, Kt) {
          var Wt = [].concat(jt),
            Dt = It(tt, bt, qt),
            Qt = Dt.compilerHost,
            Ct = Dt.updateFile,
            Jt = Dt.deleteFile,
            Vt = new Map,
            pt = 0,
            Tt = dt({}, Qt, {
              getProjectVersion: function() {
                return pt.toString()
              },
              getCompilationSettings: function() {
                return bt
              },
              getCustomTransformers: function() {
                return Kt
              },
              getScriptFileNames: function() {
                return Wt.slice()
              },
              getScriptSnapshot: function(jt) {
                var bt = tt.readFile(jt);
                if (bt && "string" === typeof bt) return qt.ScriptSnapshot.fromString(bt)
              },
              getScriptVersion: function(tt) {
                return Vt.get(tt) || "0"
              },
              writeFile: tt.writeFile
            }),
            nt = {
              languageServiceHost: Tt,
              updateFile: function(tt) {
                pt++, Vt.set(tt.fileName, pt.toString()), Wt.includes(tt.fileName) || Wt.push(tt.fileName), Ct(tt)
              },
              deleteFile: function(tt) {
                pt++, Vt.set(tt.fileName, pt.toString());
                var jt = Wt.indexOf(tt.fileName); - 1 !== jt && Wt.splice(jt, 1), Jt(tt)
              }
            };
          return nt
        }(tt, jt, Wt, bt, Kt),
        Qt = Dt.languageServiceHost,
        Ct = Dt.updateFile,
        Vt = Dt.deleteFile,
        pt = bt.createLanguageService(Qt),
        Tt = pt.getCompilerOptionsDiagnostics();
      if (Tt.length) {
        var nt = It(tt, qt, bt);
        throw new Error(bt.formatDiagnostics(Tt, nt.compilerHost))
      }
      return {
        name: "vfs",
        sys: tt,
        languageService: pt,
        getSourceFile: function(tt) {
          var jt;
          return null == (jt = pt.getProgram()) ? void 0 : jt.getSourceFile(tt)
        },
        createFile: function(tt, jt) {
          Ct(bt.createSourceFile(tt, jt, Wt.target, !1))
        },
        updateFile: function(tt, jt, dt) {
          var qt = pt.getProgram().getSourceFile(tt);
          if (!qt) throw new Error("Did not find a source file for " + tt);
          var Kt = qt.text,
            Wt = null != dt ? dt : bt.createTextSpan(0, Kt.length),
            Dt = Kt.slice(0, Wt.start) + jt + Kt.slice(Wt.start + Wt.length),
            Qt = bt.updateSourceFile(qt, Dt, {
              span: Wt,
              newLength: jt.length
            });
          Ct(Qt)
        },
        deleteFile: function(tt) {
          var jt = pt.getProgram().getSourceFile(tt);
          jt && Vt(jt)
        }
      }
    }

    function Qt(tt) {
      throw new Error("Method '" + tt + "' is not implemented.")
    }

    function Ct(tt, jt) {
      return function() {
        for (var bt = arguments.length, dt = new Array(bt), qt = 0; qt < bt; qt++) dt[qt] = arguments[qt];
        var Kt = jt.apply(void 0, dt),
          Dt = "string" === typeof Kt ? Kt.slice(0, 80) + "..." : Kt;
        return Wt.apply(void 0, ["> " + tt].concat(dt)), Wt("< " + Dt), Kt
      }
    }
    var Jt = function(tt) {
        return dt({}, tt.getDefaultCompilerOptions(), {
          jsx: tt.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: tt.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, tt.versionMajorMinor && Number(tt.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: tt.ModuleResolutionKind.NodeJs
        })
      },
      Vt = function(tt) {
        return tt.replace("/", "/lib.").toLowerCase()
      };

    function pt(tt) {
      return {
        args: [],
        createDirectory: function() {
          return Qt("createDirectory")
        },
        directoryExists: Ct("directoryExists", (function(jt) {
          return Array.from(tt.keys()).some((function(tt) {
            return tt.startsWith(jt)
          }))
        })),
        exit: function() {
          return Qt("exit")
        },
        fileExists: Ct("fileExists", (function(jt) {
          return tt.has(jt) || tt.has(Vt(jt))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Qt("getExecutingFilePath")
        },
        readDirectory: Ct("readDirectory", (function(jt) {
          return "/" === jt ? Array.from(tt.keys()) : []
        })),
        readFile: Ct("readFile", (function(jt) {
          var bt;
          return null != (bt = tt.get(jt)) ? bt : tt.get(Vt(jt))
        })),
        resolvePath: function(tt) {
          return tt
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Qt("write")
        },
        writeFile: function(jt, bt) {
          tt.set(jt, bt)
        },
        deleteFile: function(jt) {
          tt.delete(jt)
        }
      }
    }

    function It(tt, jt, bt) {
      var qt = new Map;
      return {
        compilerHost: dt({}, tt, {
          getCanonicalFileName: function(tt) {
            return tt
          },
          getDefaultLibFileName: function() {
            return "/" + bt.getDefaultLibFileName(jt)
          },
          getNewLine: function() {
            return tt.newLine
          },
          getSourceFile: function(dt, Kt) {
            var Wt, Dt;
            return qt.get(dt) || (Dt = bt.createSourceFile(dt, tt.readFile(dt), null != (Wt = null != Kt ? Kt : jt.target) ? Wt : Jt(bt).target, !1), qt.set(Dt.fileName, Dt), Dt)
          },
          useCaseSensitiveFileNames: function() {
            return tt.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(jt) {
          var bt = qt.has(jt.fileName);
          return tt.writeFile(jt.fileName, jt.text), qt.set(jt.fileName, jt), bt
        },
        deleteFile: function(jt) {
          var bt = qt.has(jt.fileName);
          return qt.delete(jt.fileName), tt.deleteFile(jt.fileName), bt
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);