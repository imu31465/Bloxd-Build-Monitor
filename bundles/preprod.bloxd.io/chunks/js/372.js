export const id = 372;
export const ids = [372];
export const modules = {
  55137: (ee, Pe, Ne) => {
    function Me() {
      return Me = Object.assign ? Object.assign.bind() : function(ee) {
        for (var Pe = 1; Pe < arguments.length; Pe++) {
          var Ne = arguments[Pe];
          for (var Me in Ne)({}).hasOwnProperty.call(Ne, Me) && (ee[Me] = Ne[Me])
        }
        return ee
      }, Me.apply(null, arguments)
    }
    Ne.d(Pe, {
      e: () => Re,
      i: () => te
    });
    var qe = !1;
    try {
      qe = "undefined" !== typeof localStorage
    } catch (me) {}
    var ye = "undefined" !== typeof process,
      Ye = qe && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ye && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ee) {
        return ""
      };

    function te(ee, Pe, Ne, qe, ye) {
      void 0 === qe && (qe = {});
      var Ye = Me({}, Qe(Ne), qe),
        te = function(ee, Pe, Ne, qe, ye) {
          var Ye = [].concat(Pe),
            te = Le(ee, Ne, qe),
            le = te.compilerHost,
            se = te.updateFile,
            Qe = te.deleteFile,
            xe = new Map,
            Re = 0,
            me = Me({}, le, {
              getProjectVersion: function() {
                return Re.toString()
              },
              getCompilationSettings: function() {
                return Ne
              },
              getCustomTransformers: function() {
                return ye
              },
              getScriptFileNames: function() {
                return Ye.slice()
              },
              getScriptSnapshot: function(Pe) {
                var Ne = ee.readFile(Pe);
                if (Ne && "string" === typeof Ne) return qe.ScriptSnapshot.fromString(Ne)
              },
              getScriptVersion: function(ee) {
                return xe.get(ee) || "0"
              },
              writeFile: ee.writeFile
            }),
            he = {
              languageServiceHost: me,
              updateFile: function(ee) {
                Re++, xe.set(ee.fileName, Re.toString()), Ye.includes(ee.fileName) || Ye.push(ee.fileName), se(ee)
              },
              deleteFile: function(ee) {
                Re++, xe.set(ee.fileName, Re.toString());
                var Pe = Ye.indexOf(ee.fileName); - 1 !== Pe && Ye.splice(Pe, 1), Qe(ee)
              }
            };
          return he
        }(ee, Pe, Ye, Ne, ye),
        le = te.languageServiceHost,
        se = te.updateFile,
        xe = te.deleteFile,
        Re = Ne.createLanguageService(le),
        me = Re.getCompilerOptionsDiagnostics();
      if (me.length) {
        var he = Le(ee, qe, Ne);
        throw new Error(Ne.formatDiagnostics(me, he.compilerHost))
      }
      return {
        name: "vfs",
        sys: ee,
        languageService: Re,
        getSourceFile: function(ee) {
          var Pe;
          return null == (Pe = Re.getProgram()) ? void 0 : Pe.getSourceFile(ee)
        },
        createFile: function(ee, Pe) {
          se(Ne.createSourceFile(ee, Pe, Ye.target, !1))
        },
        updateFile: function(ee, Pe, Me) {
          var qe = Re.getProgram().getSourceFile(ee);
          if (!qe) throw new Error("Did not find a source file for " + ee);
          var ye = qe.text,
            Ye = null != Me ? Me : Ne.createTextSpan(0, ye.length),
            te = ye.slice(0, Ye.start) + Pe + ye.slice(Ye.start + Ye.length),
            le = Ne.updateSourceFile(qe, te, {
              span: Ye,
              newLength: Pe.length
            });
          se(le)
        },
        deleteFile: function(ee) {
          var Pe = Re.getProgram().getSourceFile(ee);
          Pe && xe(Pe)
        }
      }
    }

    function le(ee) {
      throw new Error("Method '" + ee + "' is not implemented.")
    }

    function se(ee, Pe) {
      return function() {
        for (var Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
        var ye = Pe.apply(void 0, Me),
          te = "string" === typeof ye ? ye.slice(0, 80) + "..." : ye;
        return Ye.apply(void 0, ["> " + ee].concat(Me)), Ye("< " + te), ye
      }
    }
    var Qe = function(ee) {
        return Me({}, ee.getDefaultCompilerOptions(), {
          jsx: ee.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ee.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ee.versionMajorMinor && Number(ee.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ee.ModuleResolutionKind.NodeJs
        })
      },
      xe = function(ee) {
        return ee.replace("/", "/lib.").toLowerCase()
      };

    function Re(ee) {
      return {
        args: [],
        createDirectory: function() {
          return le("createDirectory")
        },
        directoryExists: se("directoryExists", (function(Pe) {
          return Array.from(ee.keys()).some((function(ee) {
            return ee.startsWith(Pe)
          }))
        })),
        exit: function() {
          return le("exit")
        },
        fileExists: se("fileExists", (function(Pe) {
          return ee.has(Pe) || ee.has(xe(Pe))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return le("getExecutingFilePath")
        },
        readDirectory: se("readDirectory", (function(Pe) {
          return "/" === Pe ? Array.from(ee.keys()) : []
        })),
        readFile: se("readFile", (function(Pe) {
          var Ne;
          return null != (Ne = ee.get(Pe)) ? Ne : ee.get(xe(Pe))
        })),
        resolvePath: function(ee) {
          return ee
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return le("write")
        },
        writeFile: function(Pe, Ne) {
          ee.set(Pe, Ne)
        },
        deleteFile: function(Pe) {
          ee.delete(Pe)
        }
      }
    }

    function Le(ee, Pe, Ne) {
      var qe = new Map;
      return {
        compilerHost: Me({}, ee, {
          getCanonicalFileName: function(ee) {
            return ee
          },
          getDefaultLibFileName: function() {
            return "/" + Ne.getDefaultLibFileName(Pe)
          },
          getNewLine: function() {
            return ee.newLine
          },
          getSourceFile: function(Me, ye) {
            var Ye, te;
            return qe.get(Me) || (te = Ne.createSourceFile(Me, ee.readFile(Me), null != (Ye = null != ye ? ye : Pe.target) ? Ye : Qe(Ne).target, !1), qe.set(te.fileName, te), te)
          },
          useCaseSensitiveFileNames: function() {
            return ee.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Pe) {
          var Ne = qe.has(Pe.fileName);
          return ee.writeFile(Pe.fileName, Pe.text), qe.set(Pe.fileName, Pe), Ne
        },
        deleteFile: function(Pe) {
          var Ne = qe.has(Pe.fileName);
          return qe.delete(Pe.fileName), ee.deleteFile(Pe.fileName), Ne
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);