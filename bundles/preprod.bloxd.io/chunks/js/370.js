export const id = 370;
export const ids = [370];
export const modules = {
  55562: (OO, DO, MO) => {
    function TO() {
      return TO = Object.assign ? Object.assign.bind() : function(OO) {
        for (var DO = 1; DO < arguments.length; DO++) {
          var MO = arguments[DO];
          for (var TO in MO)({}).hasOwnProperty.call(MO, TO) && (OO[TO] = MO[TO])
        }
        return OO
      }, TO.apply(null, arguments)
    }
    MO.d(DO, {
      b: () => gO,
      d: () => uO
    });
    var SO = !1;
    try {
      SO = "undefined" !== typeof localStorage
    } catch (EO) {}
    var HO = "undefined" !== typeof process,
      IO = SO && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || HO && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(OO) {
        return ""
      };

    function uO(OO, DO, MO, SO, HO) {
      void 0 === SO && (SO = {});
      var IO = TO({}, QO(MO), SO),
        uO = function(OO, DO, MO, SO, HO) {
          var IO = [].concat(DO),
            uO = zO(OO, MO, SO),
            kO = uO.compilerHost,
            aO = uO.updateFile,
            QO = uO.deleteFile,
            LO = new Map,
            gO = 0,
            EO = TO({}, kO, {
              getProjectVersion: function() {
                return gO.toString()
              },
              getCompilationSettings: function() {
                return MO
              },
              getCustomTransformers: function() {
                return HO
              },
              getScriptFileNames: function() {
                return IO.slice()
              },
              getScriptSnapshot: function(DO) {
                var MO = OO.readFile(DO);
                if (MO && "string" === typeof MO) return SO.ScriptSnapshot.fromString(MO)
              },
              getScriptVersion: function(OO) {
                return LO.get(OO) || "0"
              },
              writeFile: OO.writeFile
            }),
            PO = {
              languageServiceHost: EO,
              updateFile: function(OO) {
                gO++, LO.set(OO.fileName, gO.toString()), IO.includes(OO.fileName) || IO.push(OO.fileName), aO(OO)
              },
              deleteFile: function(OO) {
                gO++, LO.set(OO.fileName, gO.toString());
                var DO = IO.indexOf(OO.fileName); - 1 !== DO && IO.splice(DO, 1), QO(OO)
              }
            };
          return PO
        }(OO, DO, IO, MO, HO),
        kO = uO.languageServiceHost,
        aO = uO.updateFile,
        LO = uO.deleteFile,
        gO = MO.createLanguageService(kO),
        EO = gO.getCompilerOptionsDiagnostics();
      if (EO.length) {
        var PO = zO(OO, SO, MO);
        throw new Error(MO.formatDiagnostics(EO, PO.compilerHost))
      }
      return {
        name: "vfs",
        sys: OO,
        languageService: gO,
        getSourceFile: function(OO) {
          var DO;
          return null == (DO = gO.getProgram()) ? void 0 : DO.getSourceFile(OO)
        },
        createFile: function(OO, DO) {
          aO(MO.createSourceFile(OO, DO, IO.target, !1))
        },
        updateFile: function(OO, DO, TO) {
          var SO = gO.getProgram().getSourceFile(OO);
          if (!SO) throw new Error("Did not find a source file for " + OO);
          var HO = SO.text,
            IO = null != TO ? TO : MO.createTextSpan(0, HO.length),
            uO = HO.slice(0, IO.start) + DO + HO.slice(IO.start + IO.length),
            kO = MO.updateSourceFile(SO, uO, {
              span: IO,
              newLength: DO.length
            });
          aO(kO)
        },
        deleteFile: function(OO) {
          var DO = gO.getProgram().getSourceFile(OO);
          DO && LO(DO)
        }
      }
    }

    function kO(OO) {
      throw new Error("Method '" + OO + "' is not implemented.")
    }

    function aO(OO, DO) {
      return function() {
        for (var MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
        var HO = DO.apply(void 0, TO),
          uO = "string" === typeof HO ? HO.slice(0, 80) + "..." : HO;
        return IO.apply(void 0, ["> " + OO].concat(TO)), IO("< " + uO), HO
      }
    }
    var QO = function(OO) {
        return TO({}, OO.getDefaultCompilerOptions(), {
          jsx: OO.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: OO.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, OO.versionMajorMinor && Number(OO.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: OO.ModuleResolutionKind.NodeJs
        })
      },
      LO = function(OO) {
        return OO.replace("/", "/lib.").toLowerCase()
      };

    function gO(OO) {
      return {
        args: [],
        createDirectory: function() {
          return kO("createDirectory")
        },
        directoryExists: aO("directoryExists", (function(DO) {
          return Array.from(OO.keys()).some((function(OO) {
            return OO.startsWith(DO)
          }))
        })),
        exit: function() {
          return kO("exit")
        },
        fileExists: aO("fileExists", (function(DO) {
          return OO.has(DO) || OO.has(LO(DO))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return kO("getExecutingFilePath")
        },
        readDirectory: aO("readDirectory", (function(DO) {
          return "/" === DO ? Array.from(OO.keys()) : []
        })),
        readFile: aO("readFile", (function(DO) {
          var MO;
          return null != (MO = OO.get(DO)) ? MO : OO.get(LO(DO))
        })),
        resolvePath: function(OO) {
          return OO
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return kO("write")
        },
        writeFile: function(DO, MO) {
          OO.set(DO, MO)
        },
        deleteFile: function(DO) {
          OO.delete(DO)
        }
      }
    }

    function zO(OO, DO, MO) {
      var SO = new Map;
      return {
        compilerHost: TO({}, OO, {
          getCanonicalFileName: function(OO) {
            return OO
          },
          getDefaultLibFileName: function() {
            return "/" + MO.getDefaultLibFileName(DO)
          },
          getNewLine: function() {
            return OO.newLine
          },
          getSourceFile: function(TO, HO) {
            var IO, uO;
            return SO.get(TO) || (uO = MO.createSourceFile(TO, OO.readFile(TO), null != (IO = null != HO ? HO : DO.target) ? IO : QO(MO).target, !1), SO.set(uO.fileName, uO), uO)
          },
          useCaseSensitiveFileNames: function() {
            return OO.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(DO) {
          var MO = SO.has(DO.fileName);
          return OO.writeFile(DO.fileName, DO.text), SO.set(DO.fileName, DO), MO
        },
        deleteFile: function(DO) {
          var MO = SO.has(DO.fileName);
          return SO.delete(DO.fileName), OO.deleteFile(DO.fileName), MO
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);