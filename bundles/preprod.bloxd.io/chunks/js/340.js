export const id = 340;
export const ids = [340];
export const modules = {
  53440: (TT, wT, NT) => {
    function dT() {
      return dT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT)({}).hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, dT.apply(null, arguments)
    }
    NT.d(wT, {
      b: () => mT,
      d: () => YT
    });
    var yT = !1;
    try {
      yT = "undefined" !== typeof localStorage
    } catch (BT) {}
    var rT = "undefined" !== typeof process,
      xT = yT && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || rT && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(TT) {
        return ""
      };

    function YT(TT, wT, NT, yT, rT) {
      void 0 === yT && (yT = {});
      var xT = dT({}, VT(NT), yT),
        YT = function(TT, wT, NT, yT, rT) {
          var xT = [].concat(wT),
            YT = WT(TT, NT, yT),
            GT = YT.compilerHost,
            oT = YT.updateFile,
            VT = YT.deleteFile,
            hT = new Map,
            mT = 0,
            BT = dT({}, GT, {
              getProjectVersion: function() {
                return mT.toString()
              },
              getCompilationSettings: function() {
                return NT
              },
              getCustomTransformers: function() {
                return rT
              },
              getScriptFileNames: function() {
                return xT.slice()
              },
              getScriptSnapshot: function(wT) {
                var NT = TT.readFile(wT);
                if (NT && "string" === typeof NT) return yT.ScriptSnapshot.fromString(NT)
              },
              getScriptVersion: function(TT) {
                return hT.get(TT) || "0"
              },
              writeFile: TT.writeFile
            }),
            FT = {
              languageServiceHost: BT,
              updateFile: function(TT) {
                mT++, hT.set(TT.fileName, mT.toString()), xT.includes(TT.fileName) || xT.push(TT.fileName), oT(TT)
              },
              deleteFile: function(TT) {
                mT++, hT.set(TT.fileName, mT.toString());
                var wT = xT.indexOf(TT.fileName); - 1 !== wT && xT.splice(wT, 1), VT(TT)
              }
            };
          return FT
        }(TT, wT, xT, NT, rT),
        GT = YT.languageServiceHost,
        oT = YT.updateFile,
        hT = YT.deleteFile,
        mT = NT.createLanguageService(GT),
        BT = mT.getCompilerOptionsDiagnostics();
      if (BT.length) {
        var FT = WT(TT, yT, NT);
        throw new Error(NT.formatDiagnostics(BT, FT.compilerHost))
      }
      return {
        name: "vfs",
        sys: TT,
        languageService: mT,
        getSourceFile: function(TT) {
          var wT;
          return null == (wT = mT.getProgram()) ? void 0 : wT.getSourceFile(TT)
        },
        createFile: function(TT, wT) {
          oT(NT.createSourceFile(TT, wT, xT.target, !1))
        },
        updateFile: function(TT, wT, dT) {
          var yT = mT.getProgram().getSourceFile(TT);
          if (!yT) throw new Error("Did not find a source file for " + TT);
          var rT = yT.text,
            xT = null != dT ? dT : NT.createTextSpan(0, rT.length),
            YT = rT.slice(0, xT.start) + wT + rT.slice(xT.start + xT.length),
            GT = NT.updateSourceFile(yT, YT, {
              span: xT,
              newLength: wT.length
            });
          oT(GT)
        },
        deleteFile: function(TT) {
          var wT = mT.getProgram().getSourceFile(TT);
          wT && hT(wT)
        }
      }
    }

    function GT(TT) {
      throw new Error("Method '" + TT + "' is not implemented.")
    }

    function oT(TT, wT) {
      return function() {
        for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        var rT = wT.apply(void 0, dT),
          YT = "string" === typeof rT ? rT.slice(0, 80) + "..." : rT;
        return xT.apply(void 0, ["> " + TT].concat(dT)), xT("< " + YT), rT
      }
    }
    var VT = function(TT) {
        return dT({}, TT.getDefaultCompilerOptions(), {
          jsx: TT.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: TT.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, TT.versionMajorMinor && Number(TT.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: TT.ModuleResolutionKind.NodeJs
        })
      },
      hT = function(TT) {
        return TT.replace("/", "/lib.").toLowerCase()
      };

    function mT(TT) {
      return {
        args: [],
        createDirectory: function() {
          return GT("createDirectory")
        },
        directoryExists: oT("directoryExists", (function(wT) {
          return Array.from(TT.keys()).some((function(TT) {
            return TT.startsWith(wT)
          }))
        })),
        exit: function() {
          return GT("exit")
        },
        fileExists: oT("fileExists", (function(wT) {
          return TT.has(wT) || TT.has(hT(wT))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return GT("getExecutingFilePath")
        },
        readDirectory: oT("readDirectory", (function(wT) {
          return "/" === wT ? Array.from(TT.keys()) : []
        })),
        readFile: oT("readFile", (function(wT) {
          var NT;
          return null != (NT = TT.get(wT)) ? NT : TT.get(hT(wT))
        })),
        resolvePath: function(TT) {
          return TT
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return GT("write")
        },
        writeFile: function(wT, NT) {
          TT.set(wT, NT)
        },
        deleteFile: function(wT) {
          TT.delete(wT)
        }
      }
    }

    function WT(TT, wT, NT) {
      var yT = new Map;
      return {
        compilerHost: dT({}, TT, {
          getCanonicalFileName: function(TT) {
            return TT
          },
          getDefaultLibFileName: function() {
            return "/" + NT.getDefaultLibFileName(wT)
          },
          getNewLine: function() {
            return TT.newLine
          },
          getSourceFile: function(dT, rT) {
            var xT, YT;
            return yT.get(dT) || (YT = NT.createSourceFile(dT, TT.readFile(dT), null != (xT = null != rT ? rT : wT.target) ? xT : VT(NT).target, !1), yT.set(YT.fileName, YT), YT)
          },
          useCaseSensitiveFileNames: function() {
            return TT.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(wT) {
          var NT = yT.has(wT.fileName);
          return TT.writeFile(wT.fileName, wT.text), yT.set(wT.fileName, wT), NT
        },
        deleteFile: function(wT) {
          var NT = yT.has(wT.fileName);
          return yT.delete(wT.fileName), TT.deleteFile(wT.fileName), NT
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);