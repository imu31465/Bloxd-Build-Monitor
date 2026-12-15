export const id = 367;
export const ids = [367];
export const modules = {
  55527: (DD, JD, FD) => {
    function kD() {
      return kD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD)({}).hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, kD.apply(null, arguments)
    }
    FD.d(JD, {
      b: () => tD,
      d: () => dD
    });
    var sD = !1;
    try {
      sD = "undefined" !== typeof localStorage
    } catch (yD) {}
    var UD = "undefined" !== typeof process,
      xD = sD && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || UD && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(DD) {
        return ""
      };

    function dD(DD, JD, FD, sD, UD) {
      void 0 === sD && (sD = {});
      var xD = kD({}, zD(FD), sD),
        dD = function(DD, JD, FD, sD, UD) {
          var xD = [].concat(JD),
            dD = eD(DD, FD, sD),
            uD = dD.compilerHost,
            pD = dD.updateFile,
            zD = dD.deleteFile,
            jD = new Map,
            tD = 0,
            yD = kD({}, uD, {
              getProjectVersion: function() {
                return tD.toString()
              },
              getCompilationSettings: function() {
                return FD
              },
              getCustomTransformers: function() {
                return UD
              },
              getScriptFileNames: function() {
                return xD.slice()
              },
              getScriptSnapshot: function(JD) {
                var FD = DD.readFile(JD);
                if (FD && "string" === typeof FD) return sD.ScriptSnapshot.fromString(FD)
              },
              getScriptVersion: function(DD) {
                return jD.get(DD) || "0"
              },
              writeFile: DD.writeFile
            }),
            hD = {
              languageServiceHost: yD,
              updateFile: function(DD) {
                tD++, jD.set(DD.fileName, tD.toString()), xD.includes(DD.fileName) || xD.push(DD.fileName), pD(DD)
              },
              deleteFile: function(DD) {
                tD++, jD.set(DD.fileName, tD.toString());
                var JD = xD.indexOf(DD.fileName); - 1 !== JD && xD.splice(JD, 1), zD(DD)
              }
            };
          return hD
        }(DD, JD, xD, FD, UD),
        uD = dD.languageServiceHost,
        pD = dD.updateFile,
        jD = dD.deleteFile,
        tD = FD.createLanguageService(uD),
        yD = tD.getCompilerOptionsDiagnostics();
      if (yD.length) {
        var hD = eD(DD, sD, FD);
        throw new Error(FD.formatDiagnostics(yD, hD.compilerHost))
      }
      return {
        name: "vfs",
        sys: DD,
        languageService: tD,
        getSourceFile: function(DD) {
          var JD;
          return null == (JD = tD.getProgram()) ? void 0 : JD.getSourceFile(DD)
        },
        createFile: function(DD, JD) {
          pD(FD.createSourceFile(DD, JD, xD.target, !1))
        },
        updateFile: function(DD, JD, kD) {
          var sD = tD.getProgram().getSourceFile(DD);
          if (!sD) throw new Error("Did not find a source file for " + DD);
          var UD = sD.text,
            xD = null != kD ? kD : FD.createTextSpan(0, UD.length),
            dD = UD.slice(0, xD.start) + JD + UD.slice(xD.start + xD.length),
            uD = FD.updateSourceFile(sD, dD, {
              span: xD,
              newLength: JD.length
            });
          pD(uD)
        },
        deleteFile: function(DD) {
          var JD = tD.getProgram().getSourceFile(DD);
          JD && jD(JD)
        }
      }
    }

    function uD(DD) {
      throw new Error("Method '" + DD + "' is not implemented.")
    }

    function pD(DD, JD) {
      return function() {
        for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        var UD = JD.apply(void 0, kD),
          dD = "string" === typeof UD ? UD.slice(0, 80) + "..." : UD;
        return xD.apply(void 0, ["> " + DD].concat(kD)), xD("< " + dD), UD
      }
    }
    var zD = function(DD) {
        return kD({}, DD.getDefaultCompilerOptions(), {
          jsx: DD.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: DD.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, DD.versionMajorMinor && Number(DD.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: DD.ModuleResolutionKind.NodeJs
        })
      },
      jD = function(DD) {
        return DD.replace("/", "/lib.").toLowerCase()
      };

    function tD(DD) {
      return {
        args: [],
        createDirectory: function() {
          return uD("createDirectory")
        },
        directoryExists: pD("directoryExists", (function(JD) {
          return Array.from(DD.keys()).some((function(DD) {
            return DD.startsWith(JD)
          }))
        })),
        exit: function() {
          return uD("exit")
        },
        fileExists: pD("fileExists", (function(JD) {
          return DD.has(JD) || DD.has(jD(JD))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return uD("getExecutingFilePath")
        },
        readDirectory: pD("readDirectory", (function(JD) {
          return "/" === JD ? Array.from(DD.keys()) : []
        })),
        readFile: pD("readFile", (function(JD) {
          var FD;
          return null != (FD = DD.get(JD)) ? FD : DD.get(jD(JD))
        })),
        resolvePath: function(DD) {
          return DD
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return uD("write")
        },
        writeFile: function(JD, FD) {
          DD.set(JD, FD)
        },
        deleteFile: function(JD) {
          DD.delete(JD)
        }
      }
    }

    function eD(DD, JD, FD) {
      var sD = new Map;
      return {
        compilerHost: kD({}, DD, {
          getCanonicalFileName: function(DD) {
            return DD
          },
          getDefaultLibFileName: function() {
            return "/" + FD.getDefaultLibFileName(JD)
          },
          getNewLine: function() {
            return DD.newLine
          },
          getSourceFile: function(kD, UD) {
            var xD, dD;
            return sD.get(kD) || (dD = FD.createSourceFile(kD, DD.readFile(kD), null != (xD = null != UD ? UD : JD.target) ? xD : zD(FD).target, !1), sD.set(dD.fileName, dD), dD)
          },
          useCaseSensitiveFileNames: function() {
            return DD.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(JD) {
          var FD = sD.has(JD.fileName);
          return DD.writeFile(JD.fileName, JD.text), sD.set(JD.fileName, JD), FD
        },
        deleteFile: function(JD) {
          var FD = sD.has(JD.fileName);
          return sD.delete(JD.fileName), DD.deleteFile(JD.fileName), FD
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);