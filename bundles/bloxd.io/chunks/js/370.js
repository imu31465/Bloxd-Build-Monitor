export const id = 370;
export const ids = [370];
export const modules = {
  55833: (UU, jU, eU) => {
    function nU() {
      return nU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU)({}).hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, nU.apply(null, arguments)
    }
    eU.d(jU, {
      d: () => AU,
      g: () => KU
    });
    var FU = !1;
    try {
      FU = "undefined" !== typeof localStorage
    } catch (JU) {}
    var OU = "undefined" !== typeof process,
      pU = FU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || OU && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(UU) {
        return ""
      };

    function KU(UU, jU, eU, FU, OU) {
      void 0 === FU && (FU = {});
      var pU = nU({}, qU(eU), FU),
        KU = function(UU, jU, eU, FU, OU) {
          var pU = [].concat(jU),
            KU = lU(UU, eU, FU),
            TU = KU.compilerHost,
            wU = KU.updateFile,
            qU = KU.deleteFile,
            uU = new Map,
            AU = 0,
            JU = nU({}, TU, {
              getProjectVersion: function() {
                return AU.toString()
              },
              getCompilationSettings: function() {
                return eU
              },
              getCustomTransformers: function() {
                return OU
              },
              getScriptFileNames: function() {
                return pU.slice()
              },
              getScriptSnapshot: function(jU) {
                var eU = UU.readFile(jU);
                if (eU && "string" === typeof eU) return FU.ScriptSnapshot.fromString(eU)
              },
              getScriptVersion: function(UU) {
                return uU.get(UU) || "0"
              },
              writeFile: UU.writeFile
            }),
            WU = {
              languageServiceHost: JU,
              updateFile: function(UU) {
                AU++, uU.set(UU.fileName, AU.toString()), pU.includes(UU.fileName) || pU.push(UU.fileName), wU(UU)
              },
              deleteFile: function(UU) {
                AU++, uU.set(UU.fileName, AU.toString());
                var jU = pU.indexOf(UU.fileName); - 1 !== jU && pU.splice(jU, 1), qU(UU)
              }
            };
          return WU
        }(UU, jU, pU, eU, OU),
        TU = KU.languageServiceHost,
        wU = KU.updateFile,
        uU = KU.deleteFile,
        AU = eU.createLanguageService(TU),
        JU = AU.getCompilerOptionsDiagnostics();
      if (JU.length) {
        var WU = lU(UU, FU, eU);
        throw new Error(eU.formatDiagnostics(JU, WU.compilerHost))
      }
      return {
        name: "vfs",
        sys: UU,
        languageService: AU,
        getSourceFile: function(UU) {
          var jU;
          return null == (jU = AU.getProgram()) ? void 0 : jU.getSourceFile(UU)
        },
        createFile: function(UU, jU) {
          wU(eU.createSourceFile(UU, jU, pU.target, !1))
        },
        updateFile: function(UU, jU, nU) {
          var FU = AU.getProgram().getSourceFile(UU);
          if (!FU) throw new Error("Did not find a source file for " + UU);
          var OU = FU.text,
            pU = null != nU ? nU : eU.createTextSpan(0, OU.length),
            KU = OU.slice(0, pU.start) + jU + OU.slice(pU.start + pU.length),
            TU = eU.updateSourceFile(FU, KU, {
              span: pU,
              newLength: jU.length
            });
          wU(TU)
        },
        deleteFile: function(UU) {
          var jU = AU.getProgram().getSourceFile(UU);
          jU && uU(jU)
        }
      }
    }

    function TU(UU) {
      throw new Error("Method '" + UU + "' is not implemented.")
    }

    function wU(UU, jU) {
      return function() {
        for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        var OU = jU.apply(void 0, nU),
          KU = "string" === typeof OU ? OU.slice(0, 80) + "..." : OU;
        return pU.apply(void 0, ["> " + UU].concat(nU)), pU("< " + KU), OU
      }
    }
    var qU = function(UU) {
        return nU({}, UU.getDefaultCompilerOptions(), {
          jsx: UU.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: UU.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, UU.versionMajorMinor && Number(UU.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: UU.ModuleResolutionKind.NodeJs
        })
      },
      uU = function(UU) {
        return UU.replace("/", "/lib.").toLowerCase()
      };

    function AU(UU) {
      return {
        args: [],
        createDirectory: function() {
          return TU("createDirectory")
        },
        directoryExists: wU("directoryExists", (function(jU) {
          return Array.from(UU.keys()).some((function(UU) {
            return UU.startsWith(jU)
          }))
        })),
        exit: function() {
          return TU("exit")
        },
        fileExists: wU("fileExists", (function(jU) {
          return UU.has(jU) || UU.has(uU(jU))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return TU("getExecutingFilePath")
        },
        readDirectory: wU("readDirectory", (function(jU) {
          return "/" === jU ? Array.from(UU.keys()) : []
        })),
        readFile: wU("readFile", (function(jU) {
          var eU;
          return null != (eU = UU.get(jU)) ? eU : UU.get(uU(jU))
        })),
        resolvePath: function(UU) {
          return UU
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return TU("write")
        },
        writeFile: function(jU, eU) {
          UU.set(jU, eU)
        },
        deleteFile: function(jU) {
          UU.delete(jU)
        }
      }
    }

    function lU(UU, jU, eU) {
      var FU = new Map;
      return {
        compilerHost: nU({}, UU, {
          getCanonicalFileName: function(UU) {
            return UU
          },
          getDefaultLibFileName: function() {
            return "/" + eU.getDefaultLibFileName(jU)
          },
          getNewLine: function() {
            return UU.newLine
          },
          getSourceFile: function(nU, OU) {
            var pU, KU;
            return FU.get(nU) || (KU = eU.createSourceFile(nU, UU.readFile(nU), null != (pU = null != OU ? OU : jU.target) ? pU : qU(eU).target, !1), FU.set(KU.fileName, KU), KU)
          },
          useCaseSensitiveFileNames: function() {
            return UU.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(jU) {
          var eU = FU.has(jU.fileName);
          return UU.writeFile(jU.fileName, jU.text), FU.set(jU.fileName, jU), eU
        },
        deleteFile: function(jU) {
          var eU = FU.has(jU.fileName);
          return FU.delete(jU.fileName), UU.deleteFile(jU.fileName), eU
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);