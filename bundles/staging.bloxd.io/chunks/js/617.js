export const id = 617;
export const ids = [617];
export const modules = {
  53977: (JJ, ZJ, cJ) => {
    function eJ() {
      return eJ = Object.assign ? Object.assign.bind() : function(JJ) {
        for (var ZJ = 1; ZJ < arguments.length; ZJ++) {
          var cJ = arguments[ZJ];
          for (var eJ in cJ)({}).hasOwnProperty.call(cJ, eJ) && (JJ[eJ] = cJ[eJ])
        }
        return JJ
      }, eJ.apply(null, arguments)
    }
    cJ.d(ZJ, {
      d: () => SJ,
      g: () => PJ
    });
    var sJ = !1;
    try {
      sJ = "undefined" !== typeof localStorage
    } catch (CJ) {}
    var nJ = "undefined" !== typeof process,
      WJ = sJ && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || nJ && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(JJ) {
        return ""
      };

    function PJ(JJ, ZJ, cJ, sJ, nJ) {
      void 0 === sJ && (sJ = {});
      var WJ = eJ({}, iJ(cJ), sJ),
        PJ = function(JJ, ZJ, cJ, sJ, nJ) {
          var WJ = [].concat(ZJ),
            PJ = RJ(JJ, cJ, sJ),
            xJ = PJ.compilerHost,
            FJ = PJ.updateFile,
            iJ = PJ.deleteFile,
            hJ = new Map,
            SJ = 0,
            CJ = eJ({}, xJ, {
              getProjectVersion: function() {
                return SJ.toString()
              },
              getCompilationSettings: function() {
                return cJ
              },
              getCustomTransformers: function() {
                return nJ
              },
              getScriptFileNames: function() {
                return WJ.slice()
              },
              getScriptSnapshot: function(ZJ) {
                var cJ = JJ.readFile(ZJ);
                if (cJ && "string" === typeof cJ) return sJ.ScriptSnapshot.fromString(cJ)
              },
              getScriptVersion: function(JJ) {
                return hJ.get(JJ) || "0"
              },
              writeFile: JJ.writeFile
            }),
            tJ = {
              languageServiceHost: CJ,
              updateFile: function(JJ) {
                SJ++, hJ.set(JJ.fileName, SJ.toString()), WJ.includes(JJ.fileName) || WJ.push(JJ.fileName), FJ(JJ)
              },
              deleteFile: function(JJ) {
                SJ++, hJ.set(JJ.fileName, SJ.toString());
                var ZJ = WJ.indexOf(JJ.fileName); - 1 !== ZJ && WJ.splice(ZJ, 1), iJ(JJ)
              }
            };
          return tJ
        }(JJ, ZJ, WJ, cJ, nJ),
        xJ = PJ.languageServiceHost,
        FJ = PJ.updateFile,
        hJ = PJ.deleteFile,
        SJ = cJ.createLanguageService(xJ),
        CJ = SJ.getCompilerOptionsDiagnostics();
      if (CJ.length) {
        var tJ = RJ(JJ, sJ, cJ);
        throw new Error(cJ.formatDiagnostics(CJ, tJ.compilerHost))
      }
      return {
        name: "vfs",
        sys: JJ,
        languageService: SJ,
        getSourceFile: function(JJ) {
          var ZJ;
          return null == (ZJ = SJ.getProgram()) ? void 0 : ZJ.getSourceFile(JJ)
        },
        createFile: function(JJ, ZJ) {
          FJ(cJ.createSourceFile(JJ, ZJ, WJ.target, !1))
        },
        updateFile: function(JJ, ZJ, eJ) {
          var sJ = SJ.getProgram().getSourceFile(JJ);
          if (!sJ) throw new Error("Did not find a source file for " + JJ);
          var nJ = sJ.text,
            WJ = null != eJ ? eJ : cJ.createTextSpan(0, nJ.length),
            PJ = nJ.slice(0, WJ.start) + ZJ + nJ.slice(WJ.start + WJ.length),
            xJ = cJ.updateSourceFile(sJ, PJ, {
              span: WJ,
              newLength: ZJ.length
            });
          FJ(xJ)
        },
        deleteFile: function(JJ) {
          var ZJ = SJ.getProgram().getSourceFile(JJ);
          ZJ && hJ(ZJ)
        }
      }
    }

    function xJ(JJ) {
      throw new Error("Method '" + JJ + "' is not implemented.")
    }

    function FJ(JJ, ZJ) {
      return function() {
        for (var cJ = arguments.length, eJ = new Array(cJ), sJ = 0; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
        var nJ = ZJ.apply(void 0, eJ),
          PJ = "string" === typeof nJ ? nJ.slice(0, 80) + "..." : nJ;
        return WJ.apply(void 0, ["> " + JJ].concat(eJ)), WJ("< " + PJ), nJ
      }
    }
    var iJ = function(JJ) {
        return eJ({}, JJ.getDefaultCompilerOptions(), {
          jsx: JJ.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: JJ.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, JJ.versionMajorMinor && Number(JJ.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: JJ.ModuleResolutionKind.NodeJs
        })
      },
      hJ = function(JJ) {
        return JJ.replace("/", "/lib.").toLowerCase()
      };

    function SJ(JJ) {
      return {
        args: [],
        createDirectory: function() {
          return xJ("createDirectory")
        },
        directoryExists: FJ("directoryExists", (function(ZJ) {
          return Array.from(JJ.keys()).some((function(JJ) {
            return JJ.startsWith(ZJ)
          }))
        })),
        exit: function() {
          return xJ("exit")
        },
        fileExists: FJ("fileExists", (function(ZJ) {
          return JJ.has(ZJ) || JJ.has(hJ(ZJ))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return xJ("getExecutingFilePath")
        },
        readDirectory: FJ("readDirectory", (function(ZJ) {
          return "/" === ZJ ? Array.from(JJ.keys()) : []
        })),
        readFile: FJ("readFile", (function(ZJ) {
          var cJ;
          return null != (cJ = JJ.get(ZJ)) ? cJ : JJ.get(hJ(ZJ))
        })),
        resolvePath: function(JJ) {
          return JJ
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return xJ("write")
        },
        writeFile: function(ZJ, cJ) {
          JJ.set(ZJ, cJ)
        },
        deleteFile: function(ZJ) {
          JJ.delete(ZJ)
        }
      }
    }

    function RJ(JJ, ZJ, cJ) {
      var sJ = new Map;
      return {
        compilerHost: eJ({}, JJ, {
          getCanonicalFileName: function(JJ) {
            return JJ
          },
          getDefaultLibFileName: function() {
            return "/" + cJ.getDefaultLibFileName(ZJ)
          },
          getNewLine: function() {
            return JJ.newLine
          },
          getSourceFile: function(eJ, nJ) {
            var WJ, PJ;
            return sJ.get(eJ) || (PJ = cJ.createSourceFile(eJ, JJ.readFile(eJ), null != (WJ = null != nJ ? nJ : ZJ.target) ? WJ : iJ(cJ).target, !1), sJ.set(PJ.fileName, PJ), PJ)
          },
          useCaseSensitiveFileNames: function() {
            return JJ.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(ZJ) {
          var cJ = sJ.has(ZJ.fileName);
          return JJ.writeFile(ZJ.fileName, ZJ.text), sJ.set(ZJ.fileName, ZJ), cJ
        },
        deleteFile: function(ZJ) {
          var cJ = sJ.has(ZJ.fileName);
          return sJ.delete(ZJ.fileName), JJ.deleteFile(ZJ.fileName), cJ
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);