export const id = 660;
export const ids = [660];
export const modules = {
  57298: (PP, JP, RP) => {
    function AP() {
      return AP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP)({}).hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, AP.apply(null, arguments)
    }
    RP.d(JP, {
      b: () => jP,
      e: () => GP
    });
    var fP = !1;
    try {
      fP = "undefined" !== typeof localStorage
    } catch (yP) {}
    var sP = "undefined" !== typeof process,
      SP = fP && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || sP && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(PP) {
        return ""
      };

    function GP(PP, JP, RP, fP, sP) {
      void 0 === fP && (fP = {});
      var SP = AP({}, IP(RP), fP),
        GP = function(PP, JP, RP, fP, sP) {
          var SP = [].concat(JP),
            GP = vP(PP, RP, fP),
            lP = GP.compilerHost,
            wP = GP.updateFile,
            IP = GP.deleteFile,
            gP = new Map,
            jP = 0,
            yP = AP({}, lP, {
              getProjectVersion: function() {
                return jP.toString()
              },
              getCompilationSettings: function() {
                return RP
              },
              getCustomTransformers: function() {
                return sP
              },
              getScriptFileNames: function() {
                return SP.slice()
              },
              getScriptSnapshot: function(JP) {
                var RP = PP.readFile(JP);
                if (RP && "string" === typeof RP) return fP.ScriptSnapshot.fromString(RP)
              },
              getScriptVersion: function(PP) {
                return gP.get(PP) || "0"
              },
              writeFile: PP.writeFile
            }),
            zP = {
              languageServiceHost: yP,
              updateFile: function(PP) {
                jP++, gP.set(PP.fileName, jP.toString()), SP.includes(PP.fileName) || SP.push(PP.fileName), wP(PP)
              },
              deleteFile: function(PP) {
                jP++, gP.set(PP.fileName, jP.toString());
                var JP = SP.indexOf(PP.fileName); - 1 !== JP && SP.splice(JP, 1), IP(PP)
              }
            };
          return zP
        }(PP, JP, SP, RP, sP),
        lP = GP.languageServiceHost,
        wP = GP.updateFile,
        gP = GP.deleteFile,
        jP = RP.createLanguageService(lP),
        yP = jP.getCompilerOptionsDiagnostics();
      if (yP.length) {
        var zP = vP(PP, fP, RP);
        throw new Error(RP.formatDiagnostics(yP, zP.compilerHost))
      }
      return {
        name: "vfs",
        sys: PP,
        languageService: jP,
        getSourceFile: function(PP) {
          var JP;
          return null == (JP = jP.getProgram()) ? void 0 : JP.getSourceFile(PP)
        },
        createFile: function(PP, JP) {
          wP(RP.createSourceFile(PP, JP, SP.target, !1))
        },
        updateFile: function(PP, JP, AP) {
          var fP = jP.getProgram().getSourceFile(PP);
          if (!fP) throw new Error("Did not find a source file for " + PP);
          var sP = fP.text,
            SP = null != AP ? AP : RP.createTextSpan(0, sP.length),
            GP = sP.slice(0, SP.start) + JP + sP.slice(SP.start + SP.length),
            lP = RP.updateSourceFile(fP, GP, {
              span: SP,
              newLength: JP.length
            });
          wP(lP)
        },
        deleteFile: function(PP) {
          var JP = jP.getProgram().getSourceFile(PP);
          JP && gP(JP)
        }
      }
    }

    function lP(PP) {
      throw new Error("Method '" + PP + "' is not implemented.")
    }

    function wP(PP, JP) {
      return function() {
        for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        var sP = JP.apply(void 0, AP),
          GP = "string" === typeof sP ? sP.slice(0, 80) + "..." : sP;
        return SP.apply(void 0, ["> " + PP].concat(AP)), SP("< " + GP), sP
      }
    }
    var IP = function(PP) {
        return AP({}, PP.getDefaultCompilerOptions(), {
          jsx: PP.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: PP.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, PP.versionMajorMinor && Number(PP.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: PP.ModuleResolutionKind.NodeJs
        })
      },
      gP = function(PP) {
        return PP.replace("/", "/lib.").toLowerCase()
      };

    function jP(PP) {
      return {
        args: [],
        createDirectory: function() {
          return lP("createDirectory")
        },
        directoryExists: wP("directoryExists", (function(JP) {
          return Array.from(PP.keys()).some((function(PP) {
            return PP.startsWith(JP)
          }))
        })),
        exit: function() {
          return lP("exit")
        },
        fileExists: wP("fileExists", (function(JP) {
          return PP.has(JP) || PP.has(gP(JP))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return lP("getExecutingFilePath")
        },
        readDirectory: wP("readDirectory", (function(JP) {
          return "/" === JP ? Array.from(PP.keys()) : []
        })),
        readFile: wP("readFile", (function(JP) {
          var RP;
          return null != (RP = PP.get(JP)) ? RP : PP.get(gP(JP))
        })),
        resolvePath: function(PP) {
          return PP
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return lP("write")
        },
        writeFile: function(JP, RP) {
          PP.set(JP, RP)
        },
        deleteFile: function(JP) {
          PP.delete(JP)
        }
      }
    }

    function vP(PP, JP, RP) {
      var fP = new Map;
      return {
        compilerHost: AP({}, PP, {
          getCanonicalFileName: function(PP) {
            return PP
          },
          getDefaultLibFileName: function() {
            return "/" + RP.getDefaultLibFileName(JP)
          },
          getNewLine: function() {
            return PP.newLine
          },
          getSourceFile: function(AP, sP) {
            var SP, GP;
            return fP.get(AP) || (GP = RP.createSourceFile(AP, PP.readFile(AP), null != (SP = null != sP ? sP : JP.target) ? SP : IP(RP).target, !1), fP.set(GP.fileName, GP), GP)
          },
          useCaseSensitiveFileNames: function() {
            return PP.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(JP) {
          var RP = fP.has(JP.fileName);
          return PP.writeFile(JP.fileName, JP.text), fP.set(JP.fileName, JP), RP
        },
        deleteFile: function(JP) {
          var RP = fP.has(JP.fileName);
          return fP.delete(JP.fileName), PP.deleteFile(JP.fileName), RP
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);