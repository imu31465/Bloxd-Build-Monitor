export const id = 617;
export const ids = [617];
export const modules = {
  53804: (XX, RX, CX) => {
    function fX() {
      return fX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX)({}).hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, fX.apply(null, arguments)
    }
    CX.d(RX, {
      e: () => hX,
      i: () => oX
    });
    var aX = !1;
    try {
      aX = "undefined" !== typeof localStorage
    } catch (GX) {}
    var nX = "undefined" !== typeof process,
      AX = aX && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || nX && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(XX) {
        return ""
      };

    function oX(XX, RX, CX, aX, nX) {
      void 0 === aX && (aX = {});
      var AX = fX({}, cX(CX), aX),
        oX = function(XX, RX, CX, aX, nX) {
          var AX = [].concat(RX),
            oX = PX(XX, CX, aX),
            iX = oX.compilerHost,
            LX = oX.updateFile,
            cX = oX.deleteFile,
            dX = new Map,
            hX = 0,
            GX = fX({}, iX, {
              getProjectVersion: function() {
                return hX.toString()
              },
              getCompilationSettings: function() {
                return CX
              },
              getCustomTransformers: function() {
                return nX
              },
              getScriptFileNames: function() {
                return AX.slice()
              },
              getScriptSnapshot: function(RX) {
                var CX = XX.readFile(RX);
                if (CX && "string" === typeof CX) return aX.ScriptSnapshot.fromString(CX)
              },
              getScriptVersion: function(XX) {
                return dX.get(XX) || "0"
              },
              writeFile: XX.writeFile
            }),
            NX = {
              languageServiceHost: GX,
              updateFile: function(XX) {
                hX++, dX.set(XX.fileName, hX.toString()), AX.includes(XX.fileName) || AX.push(XX.fileName), LX(XX)
              },
              deleteFile: function(XX) {
                hX++, dX.set(XX.fileName, hX.toString());
                var RX = AX.indexOf(XX.fileName); - 1 !== RX && AX.splice(RX, 1), cX(XX)
              }
            };
          return NX
        }(XX, RX, AX, CX, nX),
        iX = oX.languageServiceHost,
        LX = oX.updateFile,
        dX = oX.deleteFile,
        hX = CX.createLanguageService(iX),
        GX = hX.getCompilerOptionsDiagnostics();
      if (GX.length) {
        var NX = PX(XX, aX, CX);
        throw new Error(CX.formatDiagnostics(GX, NX.compilerHost))
      }
      return {
        name: "vfs",
        sys: XX,
        languageService: hX,
        getSourceFile: function(XX) {
          var RX;
          return null == (RX = hX.getProgram()) ? void 0 : RX.getSourceFile(XX)
        },
        createFile: function(XX, RX) {
          LX(CX.createSourceFile(XX, RX, AX.target, !1))
        },
        updateFile: function(XX, RX, fX) {
          var aX = hX.getProgram().getSourceFile(XX);
          if (!aX) throw new Error("Did not find a source file for " + XX);
          var nX = aX.text,
            AX = null != fX ? fX : CX.createTextSpan(0, nX.length),
            oX = nX.slice(0, AX.start) + RX + nX.slice(AX.start + AX.length),
            iX = CX.updateSourceFile(aX, oX, {
              span: AX,
              newLength: RX.length
            });
          LX(iX)
        },
        deleteFile: function(XX) {
          var RX = hX.getProgram().getSourceFile(XX);
          RX && dX(RX)
        }
      }
    }

    function iX(XX) {
      throw new Error("Method '" + XX + "' is not implemented.")
    }

    function LX(XX, RX) {
      return function() {
        for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        var nX = RX.apply(void 0, fX),
          oX = "string" === typeof nX ? nX.slice(0, 80) + "..." : nX;
        return AX.apply(void 0, ["> " + XX].concat(fX)), AX("< " + oX), nX
      }
    }
    var cX = function(XX) {
        return fX({}, XX.getDefaultCompilerOptions(), {
          jsx: XX.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: XX.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, XX.versionMajorMinor && Number(XX.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: XX.ModuleResolutionKind.NodeJs
        })
      },
      dX = function(XX) {
        return XX.replace("/", "/lib.").toLowerCase()
      };

    function hX(XX) {
      return {
        args: [],
        createDirectory: function() {
          return iX("createDirectory")
        },
        directoryExists: LX("directoryExists", (function(RX) {
          return Array.from(XX.keys()).some((function(XX) {
            return XX.startsWith(RX)
          }))
        })),
        exit: function() {
          return iX("exit")
        },
        fileExists: LX("fileExists", (function(RX) {
          return XX.has(RX) || XX.has(dX(RX))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return iX("getExecutingFilePath")
        },
        readDirectory: LX("readDirectory", (function(RX) {
          return "/" === RX ? Array.from(XX.keys()) : []
        })),
        readFile: LX("readFile", (function(RX) {
          var CX;
          return null != (CX = XX.get(RX)) ? CX : XX.get(dX(RX))
        })),
        resolvePath: function(XX) {
          return XX
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return iX("write")
        },
        writeFile: function(RX, CX) {
          XX.set(RX, CX)
        },
        deleteFile: function(RX) {
          XX.delete(RX)
        }
      }
    }

    function PX(XX, RX, CX) {
      var aX = new Map;
      return {
        compilerHost: fX({}, XX, {
          getCanonicalFileName: function(XX) {
            return XX
          },
          getDefaultLibFileName: function() {
            return "/" + CX.getDefaultLibFileName(RX)
          },
          getNewLine: function() {
            return XX.newLine
          },
          getSourceFile: function(fX, nX) {
            var AX, oX;
            return aX.get(fX) || (oX = CX.createSourceFile(fX, XX.readFile(fX), null != (AX = null != nX ? nX : RX.target) ? AX : cX(CX).target, !1), aX.set(oX.fileName, oX), oX)
          },
          useCaseSensitiveFileNames: function() {
            return XX.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(RX) {
          var CX = aX.has(RX.fileName);
          return XX.writeFile(RX.fileName, RX.text), aX.set(RX.fileName, RX), CX
        },
        deleteFile: function(RX) {
          var CX = aX.has(RX.fileName);
          return aX.delete(RX.fileName), XX.deleteFile(RX.fileName), CX
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);