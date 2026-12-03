export const id = 651;
export const ids = [651];
export const modules = {
  56320: (UU, uU, FU) => {
    function tU() {
      return tU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU)({}).hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, tU.apply(null, arguments)
    }
    FU.d(uU, {
      e: () => WU,
      h: () => nU
    });
    var aU = !1;
    try {
      aU = "undefined" !== typeof localStorage
    } catch (xU) {}
    var gU = "undefined" !== typeof process,
      pU = aU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || gU && {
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

    function nU(UU, uU, FU, aU, gU) {
      void 0 === aU && (aU = {});
      var pU = tU({}, AU(FU), aU),
        nU = function(UU, uU, FU, aU, gU) {
          var pU = [].concat(uU),
            nU = KU(UU, FU, aU),
            NU = nU.compilerHost,
            dU = nU.updateFile,
            AU = nU.deleteFile,
            oU = new Map,
            WU = 0,
            xU = tU({}, NU, {
              getProjectVersion: function() {
                return WU.toString()
              },
              getCompilationSettings: function() {
                return FU
              },
              getCustomTransformers: function() {
                return gU
              },
              getScriptFileNames: function() {
                return pU.slice()
              },
              getScriptSnapshot: function(uU) {
                var FU = UU.readFile(uU);
                if (FU && "string" === typeof FU) return aU.ScriptSnapshot.fromString(FU)
              },
              getScriptVersion: function(UU) {
                return oU.get(UU) || "0"
              },
              writeFile: UU.writeFile
            }),
            LU = {
              languageServiceHost: xU,
              updateFile: function(UU) {
                WU++, oU.set(UU.fileName, WU.toString()), pU.includes(UU.fileName) || pU.push(UU.fileName), dU(UU)
              },
              deleteFile: function(UU) {
                WU++, oU.set(UU.fileName, WU.toString());
                var uU = pU.indexOf(UU.fileName); - 1 !== uU && pU.splice(uU, 1), AU(UU)
              }
            };
          return LU
        }(UU, uU, pU, FU, gU),
        NU = nU.languageServiceHost,
        dU = nU.updateFile,
        oU = nU.deleteFile,
        WU = FU.createLanguageService(NU),
        xU = WU.getCompilerOptionsDiagnostics();
      if (xU.length) {
        var LU = KU(UU, aU, FU);
        throw new Error(FU.formatDiagnostics(xU, LU.compilerHost))
      }
      return {
        name: "vfs",
        sys: UU,
        languageService: WU,
        getSourceFile: function(UU) {
          var uU;
          return null == (uU = WU.getProgram()) ? void 0 : uU.getSourceFile(UU)
        },
        createFile: function(UU, uU) {
          dU(FU.createSourceFile(UU, uU, pU.target, !1))
        },
        updateFile: function(UU, uU, tU) {
          var aU = WU.getProgram().getSourceFile(UU);
          if (!aU) throw new Error("Did not find a source file for " + UU);
          var gU = aU.text,
            pU = null != tU ? tU : FU.createTextSpan(0, gU.length),
            nU = gU.slice(0, pU.start) + uU + gU.slice(pU.start + pU.length),
            NU = FU.updateSourceFile(aU, nU, {
              span: pU,
              newLength: uU.length
            });
          dU(NU)
        },
        deleteFile: function(UU) {
          var uU = WU.getProgram().getSourceFile(UU);
          uU && oU(uU)
        }
      }
    }

    function NU(UU) {
      throw new Error("Method '" + UU + "' is not implemented.")
    }

    function dU(UU, uU) {
      return function() {
        for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        var gU = uU.apply(void 0, tU),
          nU = "string" === typeof gU ? gU.slice(0, 80) + "..." : gU;
        return pU.apply(void 0, ["> " + UU].concat(tU)), pU("< " + nU), gU
      }
    }
    var AU = function(UU) {
        return tU({}, UU.getDefaultCompilerOptions(), {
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
      oU = function(UU) {
        return UU.replace("/", "/lib.").toLowerCase()
      };

    function WU(UU) {
      return {
        args: [],
        createDirectory: function() {
          return NU("createDirectory")
        },
        directoryExists: dU("directoryExists", (function(uU) {
          return Array.from(UU.keys()).some((function(UU) {
            return UU.startsWith(uU)
          }))
        })),
        exit: function() {
          return NU("exit")
        },
        fileExists: dU("fileExists", (function(uU) {
          return UU.has(uU) || UU.has(oU(uU))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return NU("getExecutingFilePath")
        },
        readDirectory: dU("readDirectory", (function(uU) {
          return "/" === uU ? Array.from(UU.keys()) : []
        })),
        readFile: dU("readFile", (function(uU) {
          var FU;
          return null != (FU = UU.get(uU)) ? FU : UU.get(oU(uU))
        })),
        resolvePath: function(UU) {
          return UU
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return NU("write")
        },
        writeFile: function(uU, FU) {
          UU.set(uU, FU)
        },
        deleteFile: function(uU) {
          UU.delete(uU)
        }
      }
    }

    function KU(UU, uU, FU) {
      var aU = new Map;
      return {
        compilerHost: tU({}, UU, {
          getCanonicalFileName: function(UU) {
            return UU
          },
          getDefaultLibFileName: function() {
            return "/" + FU.getDefaultLibFileName(uU)
          },
          getNewLine: function() {
            return UU.newLine
          },
          getSourceFile: function(tU, gU) {
            var pU, nU;
            return aU.get(tU) || (nU = FU.createSourceFile(tU, UU.readFile(tU), null != (pU = null != gU ? gU : uU.target) ? pU : AU(FU).target, !1), aU.set(nU.fileName, nU), nU)
          },
          useCaseSensitiveFileNames: function() {
            return UU.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(uU) {
          var FU = aU.has(uU.fileName);
          return UU.writeFile(uU.fileName, uU.text), aU.set(uU.fileName, uU), FU
        },
        deleteFile: function(uU) {
          var FU = aU.has(uU.fileName);
          return aU.delete(uU.fileName), UU.deleteFile(uU.fileName), FU
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);