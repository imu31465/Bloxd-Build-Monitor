export const id = 664;
export const ids = [664];
export const modules = {
  57490: (NN, nN, eN) => {
    function tN() {
      return tN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN)({}).hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, tN.apply(null, arguments)
    }
    eN.d(nN, {
      e: () => dN,
      f: () => KN
    });
    var ON = !1;
    try {
      ON = "undefined" !== typeof localStorage
    } catch (BN) {}
    var VN = "undefined" !== typeof process,
      uN = ON && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || VN && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(NN) {
        return ""
      };

    function KN(NN, nN, eN, ON, VN) {
      void 0 === ON && (ON = {});
      var uN = tN({}, fN(eN), ON),
        KN = function(NN, nN, eN, ON, VN) {
          var uN = [].concat(nN),
            KN = LN(NN, eN, ON),
            HN = KN.compilerHost,
            FN = KN.updateFile,
            fN = KN.deleteFile,
            rN = new Map,
            dN = 0,
            BN = tN({}, HN, {
              getProjectVersion: function() {
                return dN.toString()
              },
              getCompilationSettings: function() {
                return eN
              },
              getCustomTransformers: function() {
                return VN
              },
              getScriptFileNames: function() {
                return uN.slice()
              },
              getScriptSnapshot: function(nN) {
                var eN = NN.readFile(nN);
                if (eN && "string" === typeof eN) return ON.ScriptSnapshot.fromString(eN)
              },
              getScriptVersion: function(NN) {
                return rN.get(NN) || "0"
              },
              writeFile: NN.writeFile
            }),
            jN = {
              languageServiceHost: BN,
              updateFile: function(NN) {
                dN++, rN.set(NN.fileName, dN.toString()), uN.includes(NN.fileName) || uN.push(NN.fileName), FN(NN)
              },
              deleteFile: function(NN) {
                dN++, rN.set(NN.fileName, dN.toString());
                var nN = uN.indexOf(NN.fileName); - 1 !== nN && uN.splice(nN, 1), fN(NN)
              }
            };
          return jN
        }(NN, nN, uN, eN, VN),
        HN = KN.languageServiceHost,
        FN = KN.updateFile,
        rN = KN.deleteFile,
        dN = eN.createLanguageService(HN),
        BN = dN.getCompilerOptionsDiagnostics();
      if (BN.length) {
        var jN = LN(NN, ON, eN);
        throw new Error(eN.formatDiagnostics(BN, jN.compilerHost))
      }
      return {
        name: "vfs",
        sys: NN,
        languageService: dN,
        getSourceFile: function(NN) {
          var nN;
          return null == (nN = dN.getProgram()) ? void 0 : nN.getSourceFile(NN)
        },
        createFile: function(NN, nN) {
          FN(eN.createSourceFile(NN, nN, uN.target, !1))
        },
        updateFile: function(NN, nN, tN) {
          var ON = dN.getProgram().getSourceFile(NN);
          if (!ON) throw new Error("Did not find a source file for " + NN);
          var VN = ON.text,
            uN = null != tN ? tN : eN.createTextSpan(0, VN.length),
            KN = VN.slice(0, uN.start) + nN + VN.slice(uN.start + uN.length),
            HN = eN.updateSourceFile(ON, KN, {
              span: uN,
              newLength: nN.length
            });
          FN(HN)
        },
        deleteFile: function(NN) {
          var nN = dN.getProgram().getSourceFile(NN);
          nN && rN(nN)
        }
      }
    }

    function HN(NN) {
      throw new Error("Method '" + NN + "' is not implemented.")
    }

    function FN(NN, nN) {
      return function() {
        for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        var VN = nN.apply(void 0, tN),
          KN = "string" === typeof VN ? VN.slice(0, 80) + "..." : VN;
        return uN.apply(void 0, ["> " + NN].concat(tN)), uN("< " + KN), VN
      }
    }
    var fN = function(NN) {
        return tN({}, NN.getDefaultCompilerOptions(), {
          jsx: NN.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: NN.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, NN.versionMajorMinor && Number(NN.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: NN.ModuleResolutionKind.NodeJs
        })
      },
      rN = function(NN) {
        return NN.replace("/", "/lib.").toLowerCase()
      };

    function dN(NN) {
      return {
        args: [],
        createDirectory: function() {
          return HN("createDirectory")
        },
        directoryExists: FN("directoryExists", (function(nN) {
          return Array.from(NN.keys()).some((function(NN) {
            return NN.startsWith(nN)
          }))
        })),
        exit: function() {
          return HN("exit")
        },
        fileExists: FN("fileExists", (function(nN) {
          return NN.has(nN) || NN.has(rN(nN))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return HN("getExecutingFilePath")
        },
        readDirectory: FN("readDirectory", (function(nN) {
          return "/" === nN ? Array.from(NN.keys()) : []
        })),
        readFile: FN("readFile", (function(nN) {
          var eN;
          return null != (eN = NN.get(nN)) ? eN : NN.get(rN(nN))
        })),
        resolvePath: function(NN) {
          return NN
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return HN("write")
        },
        writeFile: function(nN, eN) {
          NN.set(nN, eN)
        },
        deleteFile: function(nN) {
          NN.delete(nN)
        }
      }
    }

    function LN(NN, nN, eN) {
      var ON = new Map;
      return {
        compilerHost: tN({}, NN, {
          getCanonicalFileName: function(NN) {
            return NN
          },
          getDefaultLibFileName: function() {
            return "/" + eN.getDefaultLibFileName(nN)
          },
          getNewLine: function() {
            return NN.newLine
          },
          getSourceFile: function(tN, VN) {
            var uN, KN;
            return ON.get(tN) || (KN = eN.createSourceFile(tN, NN.readFile(tN), null != (uN = null != VN ? VN : nN.target) ? uN : fN(eN).target, !1), ON.set(KN.fileName, KN), KN)
          },
          useCaseSensitiveFileNames: function() {
            return NN.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(nN) {
          var eN = ON.has(nN.fileName);
          return NN.writeFile(nN.fileName, nN.text), ON.set(nN.fileName, nN), eN
        },
        deleteFile: function(nN) {
          var eN = ON.has(nN.fileName);
          return ON.delete(nN.fileName), NN.deleteFile(nN.fileName), eN
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);