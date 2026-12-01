export const id = 631;
export const ids = [631];
export const modules = {
  55061: (ee, Me, Pe) => {
    function Be() {
      return Be = Object.assign ? Object.assign.bind() : function(ee) {
        for (var Me = 1; Me < arguments.length; Me++) {
          var Pe = arguments[Me];
          for (var Be in Pe)({}).hasOwnProperty.call(Pe, Be) && (ee[Be] = Pe[Be])
        }
        return ee
      }, Be.apply(null, arguments)
    }
    Pe.d(Me, {
      b: () => ke,
      f: () => Qe
    });
    var fe = !1;
    try {
      fe = "undefined" !== typeof localStorage
    } catch (de) {}
    var Ee = "undefined" !== typeof process,
      Ne = fe && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Ee && {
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

    function Qe(ee, Me, Pe, fe, Ee) {
      void 0 === fe && (fe = {});
      var Ne = Be({}, Ue(Pe), fe),
        Qe = function(ee, Me, Pe, fe, Ee) {
          var Ne = [].concat(Me),
            Qe = ie(ee, Pe, fe),
            Fe = Qe.compilerHost,
            ge = Qe.updateFile,
            Ue = Qe.deleteFile,
            Ke = new Map,
            ke = 0,
            de = Be({}, Fe, {
              getProjectVersion: function() {
                return ke.toString()
              },
              getCompilationSettings: function() {
                return Pe
              },
              getCustomTransformers: function() {
                return Ee
              },
              getScriptFileNames: function() {
                return Ne.slice()
              },
              getScriptSnapshot: function(Me) {
                var Pe = ee.readFile(Me);
                if (Pe && "string" === typeof Pe) return fe.ScriptSnapshot.fromString(Pe)
              },
              getScriptVersion: function(ee) {
                return Ke.get(ee) || "0"
              },
              writeFile: ee.writeFile
            }),
            me = {
              languageServiceHost: de,
              updateFile: function(ee) {
                ke++, Ke.set(ee.fileName, ke.toString()), Ne.includes(ee.fileName) || Ne.push(ee.fileName), ge(ee)
              },
              deleteFile: function(ee) {
                ke++, Ke.set(ee.fileName, ke.toString());
                var Me = Ne.indexOf(ee.fileName); - 1 !== Me && Ne.splice(Me, 1), Ue(ee)
              }
            };
          return me
        }(ee, Me, Ne, Pe, Ee),
        Fe = Qe.languageServiceHost,
        ge = Qe.updateFile,
        Ke = Qe.deleteFile,
        ke = Pe.createLanguageService(Fe),
        de = ke.getCompilerOptionsDiagnostics();
      if (de.length) {
        var me = ie(ee, fe, Pe);
        throw new Error(Pe.formatDiagnostics(de, me.compilerHost))
      }
      return {
        name: "vfs",
        sys: ee,
        languageService: ke,
        getSourceFile: function(ee) {
          var Me;
          return null == (Me = ke.getProgram()) ? void 0 : Me.getSourceFile(ee)
        },
        createFile: function(ee, Me) {
          ge(Pe.createSourceFile(ee, Me, Ne.target, !1))
        },
        updateFile: function(ee, Me, Be) {
          var fe = ke.getProgram().getSourceFile(ee);
          if (!fe) throw new Error("Did not find a source file for " + ee);
          var Ee = fe.text,
            Ne = null != Be ? Be : Pe.createTextSpan(0, Ee.length),
            Qe = Ee.slice(0, Ne.start) + Me + Ee.slice(Ne.start + Ne.length),
            Fe = Pe.updateSourceFile(fe, Qe, {
              span: Ne,
              newLength: Me.length
            });
          ge(Fe)
        },
        deleteFile: function(ee) {
          var Me = ke.getProgram().getSourceFile(ee);
          Me && Ke(Me)
        }
      }
    }

    function Fe(ee) {
      throw new Error("Method '" + ee + "' is not implemented.")
    }

    function ge(ee, Me) {
      return function() {
        for (var Pe = arguments.length, Be = new Array(Pe), fe = 0; fe < Pe; fe++) Be[fe] = arguments[fe];
        var Ee = Me.apply(void 0, Be),
          Qe = "string" === typeof Ee ? Ee.slice(0, 80) + "..." : Ee;
        return Ne.apply(void 0, ["> " + ee].concat(Be)), Ne("< " + Qe), Ee
      }
    }
    var Ue = function(ee) {
        return Be({}, ee.getDefaultCompilerOptions(), {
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
      Ke = function(ee) {
        return ee.replace("/", "/lib.").toLowerCase()
      };

    function ke(ee) {
      return {
        args: [],
        createDirectory: function() {
          return Fe("createDirectory")
        },
        directoryExists: ge("directoryExists", (function(Me) {
          return Array.from(ee.keys()).some((function(ee) {
            return ee.startsWith(Me)
          }))
        })),
        exit: function() {
          return Fe("exit")
        },
        fileExists: ge("fileExists", (function(Me) {
          return ee.has(Me) || ee.has(Ke(Me))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Fe("getExecutingFilePath")
        },
        readDirectory: ge("readDirectory", (function(Me) {
          return "/" === Me ? Array.from(ee.keys()) : []
        })),
        readFile: ge("readFile", (function(Me) {
          var Pe;
          return null != (Pe = ee.get(Me)) ? Pe : ee.get(Ke(Me))
        })),
        resolvePath: function(ee) {
          return ee
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Fe("write")
        },
        writeFile: function(Me, Pe) {
          ee.set(Me, Pe)
        },
        deleteFile: function(Me) {
          ee.delete(Me)
        }
      }
    }

    function ie(ee, Me, Pe) {
      var fe = new Map;
      return {
        compilerHost: Be({}, ee, {
          getCanonicalFileName: function(ee) {
            return ee
          },
          getDefaultLibFileName: function() {
            return "/" + Pe.getDefaultLibFileName(Me)
          },
          getNewLine: function() {
            return ee.newLine
          },
          getSourceFile: function(Be, Ee) {
            var Ne, Qe;
            return fe.get(Be) || (Qe = Pe.createSourceFile(Be, ee.readFile(Be), null != (Ne = null != Ee ? Ee : Me.target) ? Ne : Ue(Pe).target, !1), fe.set(Qe.fileName, Qe), Qe)
          },
          useCaseSensitiveFileNames: function() {
            return ee.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Me) {
          var Pe = fe.has(Me.fileName);
          return ee.writeFile(Me.fileName, Me.text), fe.set(Me.fileName, Me), Pe
        },
        deleteFile: function(Me) {
          var Pe = fe.has(Me.fileName);
          return fe.delete(Me.fileName), ee.deleteFile(Me.fileName), Pe
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);