export const id = 354;
export const ids = [354];
export const modules = {
  54516: (OO, yO, EO) => {
    function kO() {
      return kO = Object.assign ? Object.assign.bind() : function(OO) {
        for (var yO = 1; yO < arguments.length; yO++) {
          var EO = arguments[yO];
          for (var kO in EO)({}).hasOwnProperty.call(EO, kO) && (OO[kO] = EO[kO])
        }
        return OO
      }, kO.apply(null, arguments)
    }
    EO.d(yO, {
      c: () => VO,
      e: () => dO
    });
    var LO = !1;
    try {
      LO = "undefined" !== typeof localStorage
    } catch (gO) {}
    var zO = "undefined" !== typeof process,
      nO = LO && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || zO && {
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

    function dO(OO, yO, EO, LO, zO) {
      void 0 === LO && (LO = {});
      var nO = kO({}, QO(EO), LO),
        dO = function(OO, yO, EO, LO, zO) {
          var nO = [].concat(yO),
            dO = tO(OO, EO, LO),
            BO = dO.compilerHost,
            HO = dO.updateFile,
            QO = dO.deleteFile,
            hO = new Map,
            VO = 0,
            gO = kO({}, BO, {
              getProjectVersion: function() {
                return VO.toString()
              },
              getCompilationSettings: function() {
                return EO
              },
              getCustomTransformers: function() {
                return zO
              },
              getScriptFileNames: function() {
                return nO.slice()
              },
              getScriptSnapshot: function(yO) {
                var EO = OO.readFile(yO);
                if (EO && "string" === typeof EO) return LO.ScriptSnapshot.fromString(EO)
              },
              getScriptVersion: function(OO) {
                return hO.get(OO) || "0"
              },
              writeFile: OO.writeFile
            }),
            wO = {
              languageServiceHost: gO,
              updateFile: function(OO) {
                VO++, hO.set(OO.fileName, VO.toString()), nO.includes(OO.fileName) || nO.push(OO.fileName), HO(OO)
              },
              deleteFile: function(OO) {
                VO++, hO.set(OO.fileName, VO.toString());
                var yO = nO.indexOf(OO.fileName); - 1 !== yO && nO.splice(yO, 1), QO(OO)
              }
            };
          return wO
        }(OO, yO, nO, EO, zO),
        BO = dO.languageServiceHost,
        HO = dO.updateFile,
        hO = dO.deleteFile,
        VO = EO.createLanguageService(BO),
        gO = VO.getCompilerOptionsDiagnostics();
      if (gO.length) {
        var wO = tO(OO, LO, EO);
        throw new Error(EO.formatDiagnostics(gO, wO.compilerHost))
      }
      return {
        name: "vfs",
        sys: OO,
        languageService: VO,
        getSourceFile: function(OO) {
          var yO;
          return null == (yO = VO.getProgram()) ? void 0 : yO.getSourceFile(OO)
        },
        createFile: function(OO, yO) {
          HO(EO.createSourceFile(OO, yO, nO.target, !1))
        },
        updateFile: function(OO, yO, kO) {
          var LO = VO.getProgram().getSourceFile(OO);
          if (!LO) throw new Error("Did not find a source file for " + OO);
          var zO = LO.text,
            nO = null != kO ? kO : EO.createTextSpan(0, zO.length),
            dO = zO.slice(0, nO.start) + yO + zO.slice(nO.start + nO.length),
            BO = EO.updateSourceFile(LO, dO, {
              span: nO,
              newLength: yO.length
            });
          HO(BO)
        },
        deleteFile: function(OO) {
          var yO = VO.getProgram().getSourceFile(OO);
          yO && hO(yO)
        }
      }
    }

    function BO(OO) {
      throw new Error("Method '" + OO + "' is not implemented.")
    }

    function HO(OO, yO) {
      return function() {
        for (var EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
        var zO = yO.apply(void 0, kO),
          dO = "string" === typeof zO ? zO.slice(0, 80) + "..." : zO;
        return nO.apply(void 0, ["> " + OO].concat(kO)), nO("< " + dO), zO
      }
    }
    var QO = function(OO) {
        return kO({}, OO.getDefaultCompilerOptions(), {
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
      hO = function(OO) {
        return OO.replace("/", "/lib.").toLowerCase()
      };

    function VO(OO) {
      return {
        args: [],
        createDirectory: function() {
          return BO("createDirectory")
        },
        directoryExists: HO("directoryExists", (function(yO) {
          return Array.from(OO.keys()).some((function(OO) {
            return OO.startsWith(yO)
          }))
        })),
        exit: function() {
          return BO("exit")
        },
        fileExists: HO("fileExists", (function(yO) {
          return OO.has(yO) || OO.has(hO(yO))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return BO("getExecutingFilePath")
        },
        readDirectory: HO("readDirectory", (function(yO) {
          return "/" === yO ? Array.from(OO.keys()) : []
        })),
        readFile: HO("readFile", (function(yO) {
          var EO;
          return null != (EO = OO.get(yO)) ? EO : OO.get(hO(yO))
        })),
        resolvePath: function(OO) {
          return OO
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return BO("write")
        },
        writeFile: function(yO, EO) {
          OO.set(yO, EO)
        },
        deleteFile: function(yO) {
          OO.delete(yO)
        }
      }
    }

    function tO(OO, yO, EO) {
      var LO = new Map;
      return {
        compilerHost: kO({}, OO, {
          getCanonicalFileName: function(OO) {
            return OO
          },
          getDefaultLibFileName: function() {
            return "/" + EO.getDefaultLibFileName(yO)
          },
          getNewLine: function() {
            return OO.newLine
          },
          getSourceFile: function(kO, zO) {
            var nO, dO;
            return LO.get(kO) || (dO = EO.createSourceFile(kO, OO.readFile(kO), null != (nO = null != zO ? zO : yO.target) ? nO : QO(EO).target, !1), LO.set(dO.fileName, dO), dO)
          },
          useCaseSensitiveFileNames: function() {
            return OO.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(yO) {
          var EO = LO.has(yO.fileName);
          return OO.writeFile(yO.fileName, yO.text), LO.set(yO.fileName, yO), EO
        },
        deleteFile: function(yO) {
          var EO = LO.has(yO.fileName);
          return LO.delete(yO.fileName), OO.deleteFile(yO.fileName), EO
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);