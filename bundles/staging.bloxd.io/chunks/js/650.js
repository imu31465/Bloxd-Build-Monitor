export const id = 650;
export const ids = [650];
export const modules = {
  56033: (FF, cF, IF) => {
    function KF() {
      return KF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF)({}).hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, KF.apply(null, arguments)
    }
    IF.d(cF, {
      b: () => kF,
      d: () => iF
    });
    var sF = !1;
    try {
      sF = "undefined" !== typeof localStorage
    } catch (YF) {}
    var AF = "undefined" !== typeof process,
      uF = sF && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || AF && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(FF) {
        return ""
      };

    function iF(FF, cF, IF, sF, AF) {
      void 0 === sF && (sF = {});
      var uF = KF({}, rF(IF), sF),
        iF = function(FF, cF, IF, sF, AF) {
          var uF = [].concat(cF),
            iF = QF(FF, IF, sF),
            bF = iF.compilerHost,
            oF = iF.updateFile,
            rF = iF.deleteFile,
            GF = new Map,
            kF = 0,
            YF = KF({}, bF, {
              getProjectVersion: function() {
                return kF.toString()
              },
              getCompilationSettings: function() {
                return IF
              },
              getCustomTransformers: function() {
                return AF
              },
              getScriptFileNames: function() {
                return uF.slice()
              },
              getScriptSnapshot: function(cF) {
                var IF = FF.readFile(cF);
                if (IF && "string" === typeof IF) return sF.ScriptSnapshot.fromString(IF)
              },
              getScriptVersion: function(FF) {
                return GF.get(FF) || "0"
              },
              writeFile: FF.writeFile
            }),
            zF = {
              languageServiceHost: YF,
              updateFile: function(FF) {
                kF++, GF.set(FF.fileName, kF.toString()), uF.includes(FF.fileName) || uF.push(FF.fileName), oF(FF)
              },
              deleteFile: function(FF) {
                kF++, GF.set(FF.fileName, kF.toString());
                var cF = uF.indexOf(FF.fileName); - 1 !== cF && uF.splice(cF, 1), rF(FF)
              }
            };
          return zF
        }(FF, cF, uF, IF, AF),
        bF = iF.languageServiceHost,
        oF = iF.updateFile,
        GF = iF.deleteFile,
        kF = IF.createLanguageService(bF),
        YF = kF.getCompilerOptionsDiagnostics();
      if (YF.length) {
        var zF = QF(FF, sF, IF);
        throw new Error(IF.formatDiagnostics(YF, zF.compilerHost))
      }
      return {
        name: "vfs",
        sys: FF,
        languageService: kF,
        getSourceFile: function(FF) {
          var cF;
          return null == (cF = kF.getProgram()) ? void 0 : cF.getSourceFile(FF)
        },
        createFile: function(FF, cF) {
          oF(IF.createSourceFile(FF, cF, uF.target, !1))
        },
        updateFile: function(FF, cF, KF) {
          var sF = kF.getProgram().getSourceFile(FF);
          if (!sF) throw new Error("Did not find a source file for " + FF);
          var AF = sF.text,
            uF = null != KF ? KF : IF.createTextSpan(0, AF.length),
            iF = AF.slice(0, uF.start) + cF + AF.slice(uF.start + uF.length),
            bF = IF.updateSourceFile(sF, iF, {
              span: uF,
              newLength: cF.length
            });
          oF(bF)
        },
        deleteFile: function(FF) {
          var cF = kF.getProgram().getSourceFile(FF);
          cF && GF(cF)
        }
      }
    }

    function bF(FF) {
      throw new Error("Method '" + FF + "' is not implemented.")
    }

    function oF(FF, cF) {
      return function() {
        for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        var AF = cF.apply(void 0, KF),
          iF = "string" === typeof AF ? AF.slice(0, 80) + "..." : AF;
        return uF.apply(void 0, ["> " + FF].concat(KF)), uF("< " + iF), AF
      }
    }
    var rF = function(FF) {
        return KF({}, FF.getDefaultCompilerOptions(), {
          jsx: FF.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: FF.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, FF.versionMajorMinor && Number(FF.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: FF.ModuleResolutionKind.NodeJs
        })
      },
      GF = function(FF) {
        return FF.replace("/", "/lib.").toLowerCase()
      };

    function kF(FF) {
      return {
        args: [],
        createDirectory: function() {
          return bF("createDirectory")
        },
        directoryExists: oF("directoryExists", (function(cF) {
          return Array.from(FF.keys()).some((function(FF) {
            return FF.startsWith(cF)
          }))
        })),
        exit: function() {
          return bF("exit")
        },
        fileExists: oF("fileExists", (function(cF) {
          return FF.has(cF) || FF.has(GF(cF))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return bF("getExecutingFilePath")
        },
        readDirectory: oF("readDirectory", (function(cF) {
          return "/" === cF ? Array.from(FF.keys()) : []
        })),
        readFile: oF("readFile", (function(cF) {
          var IF;
          return null != (IF = FF.get(cF)) ? IF : FF.get(GF(cF))
        })),
        resolvePath: function(FF) {
          return FF
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return bF("write")
        },
        writeFile: function(cF, IF) {
          FF.set(cF, IF)
        },
        deleteFile: function(cF) {
          FF.delete(cF)
        }
      }
    }

    function QF(FF, cF, IF) {
      var sF = new Map;
      return {
        compilerHost: KF({}, FF, {
          getCanonicalFileName: function(FF) {
            return FF
          },
          getDefaultLibFileName: function() {
            return "/" + IF.getDefaultLibFileName(cF)
          },
          getNewLine: function() {
            return FF.newLine
          },
          getSourceFile: function(KF, AF) {
            var uF, iF;
            return sF.get(KF) || (iF = IF.createSourceFile(KF, FF.readFile(KF), null != (uF = null != AF ? AF : cF.target) ? uF : rF(IF).target, !1), sF.set(iF.fileName, iF), iF)
          },
          useCaseSensitiveFileNames: function() {
            return FF.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(cF) {
          var IF = sF.has(cF.fileName);
          return FF.writeFile(cF.fileName, cF.text), sF.set(cF.fileName, cF), IF
        },
        deleteFile: function(cF) {
          var IF = sF.has(cF.fileName);
          return sF.delete(cF.fileName), FF.deleteFile(cF.fileName), IF
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);