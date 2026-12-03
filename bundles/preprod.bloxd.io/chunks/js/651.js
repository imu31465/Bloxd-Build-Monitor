export const id = 651;
export const ids = [651];
export const modules = {
  56127: (II, RI, sI) => {
    function WI() {
      return WI = Object.assign ? Object.assign.bind() : function(II) {
        for (var RI = 1; RI < arguments.length; RI++) {
          var sI = arguments[RI];
          for (var WI in sI)({}).hasOwnProperty.call(sI, WI) && (II[WI] = sI[WI])
        }
        return II
      }, WI.apply(null, arguments)
    }
    sI.d(RI, {
      c: () => cI,
      f: () => gI
    });
    var QI = !1;
    try {
      QI = "undefined" !== typeof localStorage
    } catch (JI) {}
    var TI = "undefined" !== typeof process,
      eI = QI && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || TI && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(II) {
        return ""
      };

    function gI(II, RI, sI, QI, TI) {
      void 0 === QI && (QI = {});
      var eI = WI({}, lI(sI), QI),
        gI = function(II, RI, sI, QI, TI) {
          var eI = [].concat(RI),
            gI = zI(II, sI, QI),
            MI = gI.compilerHost,
            OI = gI.updateFile,
            lI = gI.deleteFile,
            AI = new Map,
            cI = 0,
            JI = WI({}, MI, {
              getProjectVersion: function() {
                return cI.toString()
              },
              getCompilationSettings: function() {
                return sI
              },
              getCustomTransformers: function() {
                return TI
              },
              getScriptFileNames: function() {
                return eI.slice()
              },
              getScriptSnapshot: function(RI) {
                var sI = II.readFile(RI);
                if (sI && "string" === typeof sI) return QI.ScriptSnapshot.fromString(sI)
              },
              getScriptVersion: function(II) {
                return AI.get(II) || "0"
              },
              writeFile: II.writeFile
            }),
            qI = {
              languageServiceHost: JI,
              updateFile: function(II) {
                cI++, AI.set(II.fileName, cI.toString()), eI.includes(II.fileName) || eI.push(II.fileName), OI(II)
              },
              deleteFile: function(II) {
                cI++, AI.set(II.fileName, cI.toString());
                var RI = eI.indexOf(II.fileName); - 1 !== RI && eI.splice(RI, 1), lI(II)
              }
            };
          return qI
        }(II, RI, eI, sI, TI),
        MI = gI.languageServiceHost,
        OI = gI.updateFile,
        AI = gI.deleteFile,
        cI = sI.createLanguageService(MI),
        JI = cI.getCompilerOptionsDiagnostics();
      if (JI.length) {
        var qI = zI(II, QI, sI);
        throw new Error(sI.formatDiagnostics(JI, qI.compilerHost))
      }
      return {
        name: "vfs",
        sys: II,
        languageService: cI,
        getSourceFile: function(II) {
          var RI;
          return null == (RI = cI.getProgram()) ? void 0 : RI.getSourceFile(II)
        },
        createFile: function(II, RI) {
          OI(sI.createSourceFile(II, RI, eI.target, !1))
        },
        updateFile: function(II, RI, WI) {
          var QI = cI.getProgram().getSourceFile(II);
          if (!QI) throw new Error("Did not find a source file for " + II);
          var TI = QI.text,
            eI = null != WI ? WI : sI.createTextSpan(0, TI.length),
            gI = TI.slice(0, eI.start) + RI + TI.slice(eI.start + eI.length),
            MI = sI.updateSourceFile(QI, gI, {
              span: eI,
              newLength: RI.length
            });
          OI(MI)
        },
        deleteFile: function(II) {
          var RI = cI.getProgram().getSourceFile(II);
          RI && AI(RI)
        }
      }
    }

    function MI(II) {
      throw new Error("Method '" + II + "' is not implemented.")
    }

    function OI(II, RI) {
      return function() {
        for (var sI = arguments.length, WI = new Array(sI), QI = 0; QI < sI; QI++) WI[QI] = arguments[QI];
        var TI = RI.apply(void 0, WI),
          gI = "string" === typeof TI ? TI.slice(0, 80) + "..." : TI;
        return eI.apply(void 0, ["> " + II].concat(WI)), eI("< " + gI), TI
      }
    }
    var lI = function(II) {
        return WI({}, II.getDefaultCompilerOptions(), {
          jsx: II.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: II.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, II.versionMajorMinor && Number(II.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: II.ModuleResolutionKind.NodeJs
        })
      },
      AI = function(II) {
        return II.replace("/", "/lib.").toLowerCase()
      };

    function cI(II) {
      return {
        args: [],
        createDirectory: function() {
          return MI("createDirectory")
        },
        directoryExists: OI("directoryExists", (function(RI) {
          return Array.from(II.keys()).some((function(II) {
            return II.startsWith(RI)
          }))
        })),
        exit: function() {
          return MI("exit")
        },
        fileExists: OI("fileExists", (function(RI) {
          return II.has(RI) || II.has(AI(RI))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return MI("getExecutingFilePath")
        },
        readDirectory: OI("readDirectory", (function(RI) {
          return "/" === RI ? Array.from(II.keys()) : []
        })),
        readFile: OI("readFile", (function(RI) {
          var sI;
          return null != (sI = II.get(RI)) ? sI : II.get(AI(RI))
        })),
        resolvePath: function(II) {
          return II
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return MI("write")
        },
        writeFile: function(RI, sI) {
          II.set(RI, sI)
        },
        deleteFile: function(RI) {
          II.delete(RI)
        }
      }
    }

    function zI(II, RI, sI) {
      var QI = new Map;
      return {
        compilerHost: WI({}, II, {
          getCanonicalFileName: function(II) {
            return II
          },
          getDefaultLibFileName: function() {
            return "/" + sI.getDefaultLibFileName(RI)
          },
          getNewLine: function() {
            return II.newLine
          },
          getSourceFile: function(WI, TI) {
            var eI, gI;
            return QI.get(WI) || (gI = sI.createSourceFile(WI, II.readFile(WI), null != (eI = null != TI ? TI : RI.target) ? eI : lI(sI).target, !1), QI.set(gI.fileName, gI), gI)
          },
          useCaseSensitiveFileNames: function() {
            return II.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(RI) {
          var sI = QI.has(RI.fileName);
          return II.writeFile(RI.fileName, RI.text), QI.set(RI.fileName, RI), sI
        },
        deleteFile: function(RI) {
          var sI = QI.has(RI.fileName);
          return QI.delete(RI.fileName), II.deleteFile(RI.fileName), sI
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);